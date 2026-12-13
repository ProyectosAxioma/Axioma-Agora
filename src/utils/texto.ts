export function normalizarTexto(texto: string | null | undefined): string {
	return texto
		? texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()
		: '';
}
