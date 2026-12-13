import { config, fields, collection, singleton } from '@keystatic/core';
import { CODIGO_PAIS_DEFECTO, GITHUB_REPO, SITE_CURRENCY_SYMBOL, SITE_PROPIETARIO } from './src/consts';
import { OPCIONES_ICONOS_PILARES } from './src/data/sobreNosotros';

const isProd = Boolean(import.meta.env?.PROD);

export default config({
// Aquí cambia el usuario y repositorio en src/consts.ts (GITHUB_REPO) para producción
	storage: isProd
		? {
				kind: 'github',
				repo: GITHUB_REPO,
			}
		: {
				kind: 'local',
			},
	singletons: {
// --- CONFIGURACIÓN DE CONTACTO Y REDES SOCIALES ---
		contacto: singleton({
			label: 'Contacto y Redes Sociales',
			path: 'src/content/configuracion/contacto',
			format: { contentField: 'content' },
			schema: {
				direccion: fields.text({
					label: 'Dirección / Zona de cobertura (Opcional)',
					description: 'Dirección física, horarios o zona de entrega. Si lo dejas vacío, no se mostrará.',
					multiline: true,
				}),
				telefonos: fields.array(
					fields.object({
						etiqueta: fields.text({
							label: 'Etiqueta (Opcional)',
							description: 'Ej. Principal, Ventas, WhatsApp, Sucursal',
						}),
						numero: fields.text({
							label: 'Número de teléfono / WhatsApp (Obligatorio)',
							description: `Para números locales de 10 dígitos (ej. 5500000000), el código por defecto (+${CODIGO_PAIS_DEFECTO}) se agrega automáticamente. Para otros formatos o países (ej. España, Chile, Cuba, Ecuador), inclúyelo con + y código de país.`,
							validation: { isRequired: true, length: { min: 8 } },
						}),
						whatsapp: fields.checkbox({
							label: '¿Este número tiene WhatsApp?',
							defaultValue: true,
						}),
						principal: fields.checkbox({
							label: '¿Usar como WhatsApp principal (carrito, compras y formulario)?',
							defaultValue: false,
						}),
					}),
					{
						label: 'Teléfonos / WhatsApp',
						description: 'Agrega uno o varios números. Marca uno como principal para los botones de WhatsApp.',
						itemLabel: (props) => {
							const etiqueta = props.fields.etiqueta.value;
							const numero = props.fields.numero.value || 'Sin número';
							const principal = props.fields.principal.value ? ' (Principal)' : '';
							return `${etiqueta ? `${etiqueta}: ` : ''}${numero}${principal}`;
						},
						validation: { length: { min: 1 } },
					}
				),
				correo: fields.text({
					label: 'Correo electrónico (Opcional)',
					description: 'Si lo dejas vacío, no se mostrará en la página de contacto.',
				}),
				redes: fields.object(
					{
						facebook: fields.text({
							label: 'Facebook',
							description: 'URL completa (déjalo vacío si no usas Facebook)',
						}),
						instagram: fields.text({
							label: 'Instagram',
							description: 'URL completa (déjalo vacío si no usas Instagram)',
						}),
						tiktok: fields.text({
							label: 'TikTok',
							description: 'URL completa (déjalo vacío si no usas TikTok)',
						}),
						x: fields.text({
							label: 'X (Twitter)',
							description: 'URL completa (déjalo vacío si no usas X)',
						}),
						youtube: fields.text({
							label: 'YouTube',
							description: 'URL completa (déjalo vacío si no usas YouTube)',
						}),
						threads: fields.text({
							label: 'Threads',
							description: 'URL completa (déjalo vacío si no usas Threads)',
						}),
						linkedin: fields.text({
							label: 'LinkedIn',
							description: 'URL completa (déjalo vacío si no usas LinkedIn)',
						}),
						telegram: fields.text({
							label: 'Telegram',
							description: 'URL completa (déjalo vacío si no usas Telegram)',
						}),
						googleMaps: fields.text({
							label: 'Google Maps / Perfil de Negocio',
							description: 'Enlace a tu ubicación en Google Maps (déjalo vacío si no aplica)',
						}),
					},
					{
						label: 'Redes Sociales',
						description: 'Solo se mostrarán en el pie de página las redes que tengan un enlace.',
					}
				),
				otrasRedes: fields.array(
					fields.object({
						nombre: fields.text({
							label: 'Nombre de la red o enlace',
							description: 'Ej. Pinterest, Mercado Libre, Tienda Sucursal 2',
							validation: { isRequired: true, length: { min: 1 } },
						}),
						url: fields.text({
							label: 'Enlace (URL)',
							validation: { isRequired: true, length: { min: 1 } },
						}),
					}),
					{
						label: 'Otras redes o enlaces adicionales (Opcional)',
						description: 'Úsalo si necesitas agregar una red extra o un enlace adicional.',
						itemLabel: (props) => props.fields.nombre.value || 'Enlace adicional',
					}
				),
				content: fields.emptyContent({ extension: 'mdx' }),
			},
		}),
// --- CONFIGURACIÓN DE SOBRE NOSOTROS ---
		sobreNosotros: singleton({
			label: 'Sobre Nosotros',
			path: 'src/content/configuracion/sobre-nosotros',
			format: { contentField: 'content' },
			schema: {
				titulo: fields.text({
					label: 'Título de la página (Obligatorio)',
					validation: { isRequired: true, length: { min: 1 } },
				}),
				subtitulo: fields.text({
					label: 'Subtítulo (Opcional)',
					multiline: true,
				}),
				imagen: fields.image({
					label: 'Foto del negocio, equipo o tienda (Opcional)',
					directory: 'src/assets/sobre-nosotros',
					publicPath: '../../assets/sobre-nosotros/',
				}),
				textoAlternativoImagen: fields.text({
					label: 'Descripción de la foto (Opcional)',
					description: 'Describe brevemente la foto para accesibilidad y Google.',
				}),
				pilares: fields.array(
					fields.object({
						icono: fields.select({
							label: 'Ícono',
							options: OPCIONES_ICONOS_PILARES,
							defaultValue: 'award',
						}),
						titulo: fields.text({
							label: 'Título del valor / pilar (Obligatorio)',
							validation: { isRequired: true, length: { min: 1 } },
						}),
						descripcion: fields.text({
							label: 'Descripción (Obligatorio)',
							multiline: true,
							validation: { isRequired: true, length: { min: 1 } },
						}),
					}),
					{
						label: 'Valores / Pilares de la tienda (Opcional)',
						itemLabel: (props) => props.fields.titulo.value || 'Nuevo pilar',
					}
				),
				content: fields.mdx({
					label: 'Historia y enfoque (texto principal)',
					options: {
						image: {
							directory: 'src/assets/sobre-nosotros',
							publicPath: '../../assets/sobre-nosotros/',
						},
					},
				}),
			},
		}),
// --- CONFIGURACIÓN DE TÉRMINOS Y CONDICIONES ---
		terminos: singleton({
			label: 'Términos y Condiciones',
			path: 'src/content/configuracion/terminos',
			format: { contentField: 'content' },
			schema: {
				titulo: fields.text({
					label: 'Título de la página (Obligatorio)',
					validation: { isRequired: true, length: { min: 1 } },
				}),
				descripcionSeo: fields.text({
					label: 'Descripción corta para buscadores (Opcional)',
					multiline: true,
				}),
				ultimaActualizacion: fields.text({
					label: 'Última actualización (Opcional)',
					description: 'Ej. Diciembre 2026',
				}),
				content: fields.mdx({
					label: 'Contenido de Términos y Condiciones',
				}),
			},
		}),
// --- CONFIGURACIÓN DE BANNER PROMOCIONAL ---
		promocionTienda: singleton({
			label: 'Banner Promocional',
			path: 'src/content/configuracion/promocion-tienda',
			format: { contentField: 'content' },
			schema: {
				activa: fields.checkbox({
					label: '¿Mostrar banner promocional en la parte superior?',
					description: 'Activa o desactiva el aviso global de ofertas o anuncios en todo el sitio.',
					defaultValue: false,
				}),
				etiqueta: fields.text({
					label: 'Etiqueta / Evento (Opcional)',
					description: 'Ej. Buen Fin, Envío Gratis, Oferta de Temporada',
				}),
				mensaje: fields.text({
					label: 'Mensaje principal del anuncio',
					description: 'Ej. Hasta 30% de descuento en artículos seleccionados.',
				}),
				vigencia: fields.text({
					label: 'Texto de vigencia (Opcional)',
					description: 'Ej. Válido este mes, Hasta agotar existencias.',
				}),
				textoBoton: fields.text({
					label: 'Texto del botón (Opcional)',
					description: 'Ej. Ver ofertas',
				}),
				enlaceBoton: fields.text({
					label: 'Enlace del botón (Opcional)',
					description: 'Ruta interna (ej. /productos/?promo=todas) o URL completa.',
				}),
				fechaFin: fields.date({
					label: 'Fecha límite automática (Opcional - Recomendado)',
					description: 'Al terminar este día, el banner se oculta automáticamente aunque olvides apagar el interruptor.',
				}),
				content: fields.emptyContent({ extension: 'mdx' }),
			},
		}),
	},
	collections: {
// --- COLECCIÓN DE PRODUCTOS ---
		productos: collection({
			label: 'Productos',
			slugField: 'nombre',
			path: 'src/content/productos/*',
			format: { contentField: 'content' },
			schema: {
				nombre: fields.slug({
					name: {
						label: 'Nombre del Producto (Obligatorio)',
						validation: { isRequired: true, length: { min: 1 } },
					},
				}),
				descripcion: fields.text({
					label: 'Descripción corta (Obligatorio)',
					multiline: true,
					validation: { isRequired: true, length: { min: 1 } },
				}),
				precio: fields.number({
					label: `Precio original (${SITE_CURRENCY_SYMBOL}) (Obligatorio)`,
					validation: { isRequired: true, min: 0 },
				}),
				precioDescuento: fields.number({
					label: 'Precio de oferta (Opcional - Dejar vacío si no aplica)',
					validation: { min: 0.01 },
				}),
				promocion: fields.select({
					label: 'Promoción por cantidad',
					options: [
						{ label: 'Ninguna', value: 'ninguna' },
						{ label: '2x1', value: '2x1' },
						{ label: '3x2', value: '3x2' },
					],
					defaultValue: 'ninguna',
				}),
				categorias: fields.array(
					fields.text({
						label: 'Categoría',
						validation: { isRequired: true, length: { min: 1 } },
					}),
					{
						label: 'Categorías (Obligatorio al menos 1)',
						itemLabel: (props) => props.value || 'Nueva categoría',
						validation: { length: { min: 1 } },
					}
				),
				subcategorias: fields.array(
					fields.text({
						label: 'Subcategoría',
						validation: { isRequired: true, length: { min: 1 } },
					}),
					{
						label: 'Subcategorías (Opcional)',
						itemLabel: (props) => props.value || 'Nueva subcategoría',
					}
				),
				imagenPrincipal: fields.image({
					label: 'Imagen Principal / Portada (Obligatorio)',
					directory: 'src/assets/productos',
					publicPath: '../../assets/productos/',
					validation: { isRequired: true },
				}),
				imagenesSecundarias: fields.array(
					fields.image({
						label: 'Imagen',
						directory: 'src/assets/productos',
						publicPath: '../../assets/productos/',
						validation: { isRequired: true },
					}),
					{
						label: 'Galería Secundaria (Opcional - Máximo 5 fotos)',
						validation: { length: { max: 5 } },
					}
				),
				disponibilidad: fields.checkbox({ label: '¿Hay stock disponible?', defaultValue: true }),
				destacado: fields.checkbox({ label: '¿Mostrar en el Hero de la portada?', defaultValue: false }),
				content: fields.mdx({
					label: 'Detalles completos del producto',
					options: {
						image: {
							directory: 'src/assets/productos',
							publicPath: '../../assets/productos/',
						},
					},
				}),
			},
		}),
// --- COLECCIÓN DEL BLOG ---
		blog: collection({
			label: 'Blog',
			slugField: 'title',
			path: 'src/content/blog/*',
			format: { contentField: 'content' },
			schema: {
				title: fields.slug({
					name: {
						label: 'Título del artículo (Obligatorio)',
						validation: { isRequired: true, length: { min: 1 } },
					},
				}),
				seoTitle: fields.text({ label: 'Título SEO (Opcional - para Google)' }),
				metaDescription: fields.text({
					label: 'Meta descripción SEO (Opcional - máx. recomendado 160 caracteres)',
					description: 'Si la dejas vacía, se usará el resumen del artículo recortado automáticamente.',
					multiline: true,
				}),
				description: fields.text({
					label: 'Resumen (Descripción para tarjetas) (Obligatorio)',
					multiline: true,
					validation: { isRequired: true, length: { min: 1 } },
				}),
				pubDate: fields.date({
					label: 'Fecha de publicación (Obligatorio)',
					defaultValue: { kind: 'today' },
					validation: { isRequired: true },
				}),
				updatedDate: fields.date({ label: 'Fecha de actualización (Opcional)' }),
				heroImage: fields.image({
					label: 'Imagen de Portada (Opcional)',
					directory: 'src/assets/blog',
					publicPath: '../../assets/blog/',
				}),
				author: fields.text({
					label: 'Autor',
					defaultValue: SITE_PROPIETARIO,
				}),
				categoria: fields.text({ label: 'Categoría (Opcional)' }),
				tags: fields.array(
					fields.text({
						label: 'Etiqueta',
						validation: { isRequired: true, length: { min: 1 } },
					}),
					{
						label: 'Etiquetas (Opcional)',
						itemLabel: (props) => props.value || 'Nueva etiqueta',
					}
				),
				draft: fields.checkbox({ label: 'Borrador (Ocultar al público)', defaultValue: false }),
				destacado: fields.checkbox({ label: '¿Fijar en portada del blog?', defaultValue: false }),
				tiempoLectura: fields.number({
					label: 'Tiempo estimado de lectura en minutos (Opcional)',
					validation: { min: 1 },
				}),
				content: fields.mdx({
					label: 'Contenido del artículo',
					options: {
						image: {
							directory: 'src/assets/blog',
							publicPath: '../../assets/blog/',
						},
					},
				}),
			},
		}),
	},
});
