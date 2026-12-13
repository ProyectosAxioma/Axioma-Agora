export const ICONOS_PILARES = [
	{ valor: 'award', etiqueta: 'Calidad / Premio', icono: 'tabler:award' },
	{ valor: 'shield-check', etiqueta: 'Garantía / Confianza', icono: 'tabler:shield-check' },
	{ valor: 'truck-delivery', etiqueta: 'Envíos rápidos', icono: 'tabler:truck-delivery' },
	{ valor: 'rocket', etiqueta: 'Innovación / Tendencias', icono: 'tabler:rocket' },
	{ valor: 'heart-handshake', etiqueta: 'Compromiso / Trato cercano', icono: 'tabler:heart-handshake' },
	{ valor: 'sparkles', etiqueta: 'Diseño / Exclusividad', icono: 'tabler:sparkles' },
	{ valor: 'bulb', etiqueta: 'Soluciones a medida', icono: 'tabler:bulb' },
	{ valor: 'clock', etiqueta: 'Puntualidad / Rapidez', icono: 'tabler:clock' },
	{ valor: 'thumb-up', etiqueta: 'Satisfacción', icono: 'tabler:thumb-up' },
	{ valor: 'star', etiqueta: 'Excelencia', icono: 'tabler:star' },
	{ valor: 'bolt', etiqueta: 'Atención ágil', icono: 'tabler:bolt' },
	{ valor: 'certificate', etiqueta: 'Experiencia', icono: 'tabler:certificate' },
] as const;

export type ClaveIconoPilar = (typeof ICONOS_PILARES)[number]['valor'];

export const CLAVES_ICONOS_PILARES = ICONOS_PILARES.map((i) => i.valor) as [
	ClaveIconoPilar,
	...ClaveIconoPilar[],
];

export const OPCIONES_ICONOS_PILARES = ICONOS_PILARES.map((i) => ({
	label: i.etiqueta,
	value: i.valor,
}));

export const MAPA_ICONOS_PILARES: Record<ClaveIconoPilar, string> = Object.fromEntries(
	ICONOS_PILARES.map((i) => [i.valor, i.icono])
) as Record<ClaveIconoPilar, string>;
