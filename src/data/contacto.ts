import { getEntry } from 'astro:content';
import { CODIGO_PAIS_DEFECTO } from '../consts';

export interface TelefonoContacto {
	etiqueta: string;
	numero: string;
	formateado: string;
	whatsapp: boolean;
	principal: boolean;
}

export interface RedSocialActiva {
	clave: string;
	nombre: string;
	url: string;
	icono: string;
}

export interface DatosContacto {
	direccion: string;
	telefonos: TelefonoContacto[];
	whatsappPrincipal: string;
	telefonoPrincipal: TelefonoContacto | null;
	correo: string;
	redesActivas: RedSocialActiva[];
	sameAs: string[];
}

const DEFINICION_REDES = [
	{ clave: 'facebook', nombre: 'Facebook', icono: 'tabler:brand-facebook' },
	{ clave: 'instagram', nombre: 'Instagram', icono: 'tabler:brand-instagram' },
	{ clave: 'tiktok', nombre: 'TikTok', icono: 'tabler:brand-tiktok' },
	{ clave: 'x', nombre: 'X', icono: 'tabler:brand-x' },
	{ clave: 'youtube', nombre: 'YouTube', icono: 'tabler:brand-youtube' },
	{ clave: 'threads', nombre: 'Threads', icono: 'tabler:brand-threads' },
	{ clave: 'linkedin', nombre: 'LinkedIn', icono: 'tabler:brand-linkedin' },
	{ clave: 'telegram', nombre: 'Telegram', icono: 'tabler:brand-telegram' },
	{ clave: 'googleMaps', nombre: 'Google Maps', icono: 'tabler:brand-google-maps' },
] as const;

export function limpiarTelefono(numero: string | number): string {
	return String(numero ?? '').replace(/\D/g, '');
}

export function normalizarTelefonoInternacional(numero: string | number): string {
	const texto = String(numero ?? '').trim();
	const tienePrefijoMas = texto.startsWith('+');
	const tienePrefijoDobleCero = !tienePrefijoMas && /^00\d/.test(texto);
	let limpio = limpiarTelefono(texto);
	if (!limpio) return '';
	if (tienePrefijoDobleCero) {
		limpio = limpio.slice(2);
	}
	const codigoPais = limpiarTelefono(CODIGO_PAIS_DEFECTO);
	// Solo agrega el código de país por defecto a números locales de 10 dígitos sin prefijo internacional explícito (+ o 00)
	if (!tienePrefijoMas && !tienePrefijoDobleCero && limpio.length === 10 && codigoPais) {
		return `${codigoPais}${limpio}`;
	}
	// Formato antiguo móvil en México (521 + 10 dígitos) -> E.164 actual (52 + 10 dígitos)
	if (limpio.length === 13 && limpio.startsWith('521')) {
		return `52${limpio.slice(3)}`;
	}
	return limpio;
}

function formatearTelefonoNormalizado(limpio: string): string {
	if (!limpio) return '';
	// México (+52 + 10 dígitos): LADAs de 2 dígitos (33, 55, 81) y de 3 dígitos para el resto
	if (limpio.length === 12 && limpio.startsWith('52')) {
		const nacional = limpio.slice(2);
		if (/^(33|55|81)/.test(nacional)) {
			return `+52 (${nacional.slice(0, 2)}) ${nacional.slice(2, 6)}-${nacional.slice(6)}`;
		}
		return `+52 (${nacional.slice(0, 3)}) ${nacional.slice(3, 6)}-${nacional.slice(6)}`;
	}
	// EE. UU. / Canadá (+1 + 10 dígitos)
	if (limpio.length === 11 && limpio.startsWith('1')) {
		return limpio.replace(/^1(\d{3})(\d{3})(\d{4})$/, '+1 ($1) $2-$3');
	}
	return `+${limpio}`;
}

export function formatearTelefono(numero: string | number): string {
	return formatearTelefonoNormalizado(normalizarTelefonoInternacional(numero));
}

export function normalizarUrlExterna(raw: string): string {
	const limpia = typeof raw === 'string' ? raw.trim() : '';
	if (!limpia) return '';
	const tieneProtocoloHttp = /^https?:\/\//i.test(limpia);
	const pareceHostConPuerto = /^[a-z0-9-]+(?:\.[a-z0-9-]+)+:\d+(?:[/?#]|$)/i.test(limpia);
	// Rechaza cualquier esquema explícito que no sea http:// o https:// (ej. javascript:, data:, mailto:, tel:, ftp:)
	if (!tieneProtocoloHttp && !pareceHostConPuerto && /^[a-z][a-z0-9+.-]*:/i.test(limpia)) {
		return '';
	}

	const candidata = tieneProtocoloHttp ? limpia : `https://${limpia}`;
	try {
		const parsed = new URL(candidata);
		if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return '';
		if (!parsed.hostname.includes('.')) return '';
		return parsed.toString();
	} catch {
		return '';
	}
}

export function normalizarCorreo(raw: string): string {
	const limpio = typeof raw === 'string' ? raw.trim() : '';
	if (!limpio) return '';
	return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(limpio) ? limpio : '';
}

export async function obtenerDatosContacto(): Promise<DatosContacto> {
	const entrada = await getEntry('configuracion', 'contacto');
	const data = entrada?.data;

	const telefonos: TelefonoContacto[] = (data?.telefonos ?? [])
		.map((item) => {
			const numero = normalizarTelefonoInternacional(item.numero);
			return {
				etiqueta: item.etiqueta.trim(),
				numero,
				formateado: formatearTelefonoNormalizado(numero),
				whatsapp: Boolean(item.whatsapp),
				principal: Boolean(item.principal),
			};
		})
		.filter((item) => item.numero.length >= 7);

	const telefonoPrincipal =
		telefonos.find((t) => t.principal && t.whatsapp) ??
		telefonos.find((t) => t.whatsapp) ??
		telefonos.find((t) => t.principal) ??
		telefonos[0] ??
		null;

	const whatsappPrincipal =
		(telefonos.find((t) => t.principal && t.whatsapp) ??
			telefonos.find((t) => t.whatsapp))?.numero ?? '';

	const direccion = (data?.direccion ?? '').trim();
	const correo = normalizarCorreo(data?.correo ?? '');

	const redesActivas: RedSocialActiva[] = [];
	const redesObj = data?.redes;
	if (redesObj) {
		for (const def of DEFINICION_REDES) {
			const url = normalizarUrlExterna(redesObj[def.clave]);
			if (url) {
				redesActivas.push({
					clave: def.clave,
					nombre: def.nombre,
					url,
					icono: def.icono,
				});
			}
		}
	}

	for (const otra of data?.otrasRedes ?? []) {
		const url = normalizarUrlExterna(otra.url);
		const nombre = otra.nombre.trim();
		if (url && nombre) {
			redesActivas.push({
				clave: `otra-${nombre.toLowerCase()}`,
				nombre,
				url,
				icono: 'tabler:world',
			});
		}
	}

	const sameAs = redesActivas.map((r) => r.url);

	return {
		direccion,
		telefonos,
		whatsappPrincipal,
		telefonoPrincipal,
		correo,
		redesActivas,
		sameAs,
	};
}
