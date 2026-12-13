import { SITE_CURRENCY_SYMBOL, SITE_LOCALE } from '../consts';

const formatoEntero = new Intl.NumberFormat(SITE_LOCALE, {
	minimumFractionDigits: 0,
	maximumFractionDigits: 2,
});

const formatoDecimales = new Intl.NumberFormat(SITE_LOCALE, {
	minimumFractionDigits: 2,
	maximumFractionDigits: 2,
});

export function formatearPrecio(monto: number, siempreDecimales = false): string {
	const valor = Number.isFinite(monto) ? monto : 0;
	const numeroFormateado =
		siempreDecimales || !Number.isInteger(valor)
			? formatoDecimales.format(valor)
			: formatoEntero.format(valor);
	return `${SITE_CURRENCY_SYMBOL}${numeroFormateado}`;
}
