export function formatDate(date, locale) {
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date);
}

export function formatNumber(number, locale) {
  return new Intl.NumberFormat(locale).format(number);
}
