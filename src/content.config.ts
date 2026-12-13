import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { SITE_PROPIETARIO } from './consts';
import { CLAVES_ICONOS_PILARES } from './data/sobreNosotros';
import { normalizarTexto } from './utils/texto';

// Helpers a prueba de errores de usuario o valores vacíos/null generados por Keystatic
const emptyStringToUndefined = (val: unknown) =>
	typeof val === 'string' && val.trim() === '' ? undefined : val;

const optionalString = z.preprocess(emptyStringToUndefined, z.string().optional());

const parseFechaValida = (val: unknown): Date | undefined => {
	if (val === '' || val === null || val === undefined) return undefined;
	const fecha = val instanceof Date ? val : new Date(String(val));
	return Number.isNaN(fecha.getTime()) ? undefined : fecha;
};

const optionalDate = z.preprocess(parseFechaValida, z.date().optional());

const textoOpcionalLimpio = z.preprocess(
	(val) => (typeof val === 'string' ? val.trim() : ''),
	z.string().default('')
);

const parseBoolean = (val: unknown, defaultValue: boolean): boolean => {
	if (typeof val === 'boolean') return val;
	if (typeof val === 'string') {
		const limpio = val.trim().toLowerCase();
		if (limpio === '') return defaultValue;
		if (limpio === 'true' || limpio === '1' || limpio === 'si' || limpio === 'sí') return true;
		if (limpio === 'false' || limpio === '0' || limpio === 'no') return false;
	}
	if (typeof val === 'number') {
		if (val === 1) return true;
		if (val === 0) return false;
	}
	return defaultValue;
};

const booleanConDefecto = (defaultValue: boolean) =>
	z.preprocess((val) => parseBoolean(val, defaultValue), z.boolean().default(defaultValue));

const deduplicarListaTextos = (val: unknown): string[] => {
	if (!Array.isArray(val)) return [];
	const vistos = new Set<string>();
	const resultado: string[] = [];
	for (const item of val) {
		if (typeof item !== 'string') continue;
		const limpio = item.trim();
		const clave = normalizarTexto(limpio);
		if (!clave || vistos.has(clave)) continue;
		vistos.add(clave);
		resultado.push(limpio);
	}
	return resultado;
};

const listaTextosLimpia = z.preprocess(deduplicarListaTextos, z.array(z.string()).default([]));

const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
// LO OBLIGATORIO (Con respaldo a prueba de errores por si se edita manualmente o queda vacío)
			title: z.preprocess(
				(val) => (typeof val === 'string' && val.trim() !== '' ? val.trim() : 'Artículo sin título'),
				z.string()
			),
			description: z.preprocess(
				(val) => (typeof val === 'string' && val.trim() !== '' ? val.trim() : 'Sin descripción disponible.'),
				z.string()
			),
			pubDate: z.preprocess(
				(val) => parseFechaValida(val) ?? new Date(),
				z.date()
			),
// LO OPCIONAL (Soporta null, undefined o string vacío desde Keystatic sin romper el build)
// Fechas y Estado
			updatedDate: optionalDate,
			draft: booleanConDefecto(false),
			destacado: booleanConDefecto(false),
			tiempoLectura: z.preprocess(
				(val) => (typeof val === 'number' && Number.isFinite(val) && val >= 1 ? Math.round(val) : undefined),
				z.number().int().min(1).optional()
			),

// Multimedia
			heroImage: z.preprocess(emptyStringToUndefined, image().nullable().optional()).transform((val) => val ?? undefined),

// Taxonomía (Filtros)
			categoria: optionalString,
			tags: listaTextosLimpia,

// Autoría
			author: z.preprocess(
				(val) => (typeof val === 'string' && val.trim() !== '' ? val.trim() : SITE_PROPIETARIO),
				z.string()
			),

// SEO
			seoTitle: optionalString,
			metaDescription: optionalString,
		}),
});

// Valores para los productos
const productos = defineCollection({
	loader: glob({ base: './src/content/productos', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			nombre: z.preprocess(
				(val) => (typeof val === 'string' && val.trim() !== '' ? val.trim() : 'Producto sin nombre'),
				z.string()
			),
			descripcion: z.preprocess(
				(val) => (typeof val === 'string' ? val.trim() : ''),
				z.string().default('')
			),
			precio: z.preprocess(
				(val) => (typeof val === 'number' && Number.isFinite(val) && val >= 0 ? val : 0),
				z.number().min(0).default(0)
			),
			precioDescuento: z.preprocess(
				(val) => (typeof val === 'number' && Number.isFinite(val) && val > 0 ? val : undefined),
				z.number().positive().optional()
			),
			promocion: z.preprocess(
				(val) => (val === '2x1' || val === '3x2' ? val : 'ninguna'),
				z.enum(['ninguna', '2x1', '3x2'])
			),
			categorias: z.preprocess(
				(val) => {
					const limpias = deduplicarListaTextos(val);
					return limpias.length > 0 ? limpias : ['General'];
				},
				z.array(z.string()).default(['General'])
			),
			subcategorias: listaTextosLimpia,
// Si el usuario olvida subir la imagen principal editando a mano, usa Placeholder.svg para que no falle Astro <Image />
			imagenPrincipal: z.preprocess(
				(val) => (typeof val === 'string' && val.trim() !== '' ? val.trim() : '../../assets/Placeholder.svg'),
				image()
			),
// Filtramos elementos vacíos/nulos y recortamos a máximo 5 para que nunca falle la compilación si suben de más
			imagenesSecundarias: z.preprocess(
				(val) =>
					Array.isArray(val)
						? val
								.filter((item): item is string => typeof item === 'string')
								.map((item) => item.trim())
								.filter((item) => item.length > 0)
								.slice(0, 5)
						: undefined,
				z.array(image()).max(5).optional()
			),
			disponibilidad: booleanConDefecto(true),
			destacado: booleanConDefecto(false),
		}),
});

// Configuración editable desde Keystatic (contacto y redes sociales)
const configuracion = defineCollection({
	loader: glob({ base: './src/content/configuracion', pattern: 'contacto.{md,mdx}' }),
	schema: z.object({
		direccion: textoOpcionalLimpio,
		telefonos: z.preprocess(
			(val) => (Array.isArray(val) ? val : []),
			z
				.array(
					z.object({
						etiqueta: textoOpcionalLimpio,
						numero: z.preprocess(
							(v) =>
								typeof v === 'string'
									? v.trim()
									: typeof v === 'number' && Number.isFinite(v)
										? String(v)
										: '',
							z.string().default('')
						),
						whatsapp: booleanConDefecto(true),
						principal: booleanConDefecto(false),
					})
				)
				.default([])
		),
		correo: textoOpcionalLimpio,
		redes: z.preprocess(
			(val) => (val && typeof val === 'object' ? val : {}),
			z
				.object({
					facebook: textoOpcionalLimpio,
					instagram: textoOpcionalLimpio,
					tiktok: textoOpcionalLimpio,
					x: textoOpcionalLimpio,
					youtube: textoOpcionalLimpio,
					threads: textoOpcionalLimpio,
					linkedin: textoOpcionalLimpio,
					telegram: textoOpcionalLimpio,
					googleMaps: textoOpcionalLimpio,
				})
				.default({
					facebook: '',
					instagram: '',
					tiktok: '',
					x: '',
					youtube: '',
					threads: '',
					linkedin: '',
					telegram: '',
					googleMaps: '',
				})
		),
		otrasRedes: z.preprocess(
			(val) => (Array.isArray(val) ? val : []),
			z
				.array(
					z.object({
						nombre: textoOpcionalLimpio,
						url: textoOpcionalLimpio,
					})
				)
				.default([])
		),
	}),
});

// Página Sobre Nosotros editable desde Keystatic
const sobreNosotros = defineCollection({
	loader: glob({ base: './src/content/configuracion', pattern: 'sobre-nosotros.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			titulo: z.preprocess(
				(val) => (typeof val === 'string' && val.trim() !== '' ? val.trim() : 'Sobre Nosotros'),
				z.string()
			),
			subtitulo: textoOpcionalLimpio,
			imagen: z.preprocess(
				(val) => (typeof val === 'string' && val.trim() !== '' ? val.trim() : undefined),
				image().optional()
			),
			textoAlternativoImagen: textoOpcionalLimpio,
			pilares: z.preprocess(
				(val) => (Array.isArray(val) ? val : []),
				z
					.array(
						z.object({
							icono: z.preprocess(
								(v) =>
									typeof v === 'string' && (CLAVES_ICONOS_PILARES as readonly string[]).includes(v)
										? v
										: 'award',
								z.enum(CLAVES_ICONOS_PILARES).default('award')
							),
							titulo: textoOpcionalLimpio,
							descripcion: textoOpcionalLimpio,
						})
					)
					.default([])
			),
		}),
});

// Página Términos y Condiciones editable desde Keystatic
const terminos = defineCollection({
	loader: glob({ base: './src/content/configuracion', pattern: 'terminos.{md,mdx}' }),
	schema: z.object({
		titulo: z.preprocess(
			(val) => (typeof val === 'string' && val.trim() !== '' ? val.trim() : 'Términos y Condiciones'),
			z.string()
		),
		descripcionSeo: textoOpcionalLimpio,
		ultimaActualizacion: textoOpcionalLimpio,
	}),
});

// Banner promocional global editable desde Keystatic
const promocionTienda = defineCollection({
	loader: glob({ base: './src/content/configuracion', pattern: 'promocion-tienda.{md,mdx}' }),
	schema: z.object({
		activa: booleanConDefecto(false),
		etiqueta: textoOpcionalLimpio,
		mensaje: textoOpcionalLimpio,
		vigencia: textoOpcionalLimpio,
		textoBoton: textoOpcionalLimpio,
		enlaceBoton: textoOpcionalLimpio,
		fechaFin: z.preprocess((val) => {
			if (val instanceof Date && !Number.isNaN(val.getTime())) {
				return val.toISOString().slice(0, 10);
			}
			if (typeof val === 'string') {
				const limpia = val.trim();
				return /^\d{4}-\d{2}-\d{2}$/.test(limpia) ? limpia : '';
			}
			return '';
		}, z.string().default('')),
	}),
});

export const collections = {
	blog,
	productos,
	configuracion,
	sobreNosotros,
	terminos,
	promocionTienda,
};
