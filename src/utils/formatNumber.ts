export function formatNumber(value: number, locale: string = 'pt-BR', options?: Intl.NumberFormatOptions) {
  return new Intl.NumberFormat(locale, options).format(value);
}
