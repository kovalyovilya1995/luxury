const rubleFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

export const formatPrice = (price?: number | null): string | null =>
  typeof price === 'number' && Number.isFinite(price) && price > 0
    ? rubleFormatter.format(price)
    : null;
