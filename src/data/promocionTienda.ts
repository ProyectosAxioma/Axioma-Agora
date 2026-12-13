import { getEntry } from 'astro:content';
import { SITE_TIMEZONE } from '../consts';

export interface PromocionTiendaActiva {
	etiqueta: string;
	mensaje: string;
	vigencia: string;
	textoBoton: string;
	enlaceBoton: string;
	fechaFin: string;
}

function obtenerFechaHoyTienda(): string {
	const partes = new Intl.DateTimeFormat('en-US', {
		timeZone: SITE_TIMEZONE,
		year: 'numeric',
		month: '2-digit',
		day: '2-digit',
	}).formatToParts(new Date());
	const year = partes.find((p) => p.type === 'year')?.value ?? '';
	const month = partes.find((p) => p.type === 'month')?.value ?? '';
	const day = partes.find((p) => p.type === 'day')?.value ?? '';
	return `${year}-${month}-${day}`;
}

function sanitizarEnlaceInternoOExterno(raw: string): string {
	const limpio = raw.trim();
	if (!limpio) return '';
	if (/^(javascript|data|vbscript):/i.test(limpio)) return '';
	if (limpio.startsWith('/') && !limpio.startsWith('//')) return limpio;
	try {
		const parsed = new URL(limpio);
		if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
			return parsed.toString();
		}
	} catch {}
	return '';
}

export async function obtenerPromocionTienda(): Promise<PromocionTiendaActiva | null> {
	const entrada = await getEntry('promocionTienda', 'promocion-tienda');
	const data = entrada?.data;

	if (!data || !data.activa) {
		return null;
	}

	const mensaje = data.mensaje.trim();
	if (!mensaje) {
		return null;
	}

	const fechaFin = data.fechaFin.trim();
	if (fechaFin && obtenerFechaHoyTienda() > fechaFin) {
		return null;
	}

	return {
		etiqueta: data.etiqueta.trim(),
		mensaje,
		vigencia: data.vigencia.trim(),
		textoBoton: data.textoBoton.trim(),
		enlaceBoton: sanitizarEnlaceInternoOExterno(data.enlaceBoton),
		fechaFin,
	};
}
