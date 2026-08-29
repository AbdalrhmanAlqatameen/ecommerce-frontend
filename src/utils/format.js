export function formatPrice(value) {
  return `$${Number(value).toFixed(2)}`;
}

export function formatDate(isoDate) {
  try {
    return new Date(isoDate).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return isoDate;
  }
}

export function stockLabel(stockQuantity) {
  if (stockQuantity <= 0) return 'Out of stock';
  if (stockQuantity <= 5) return `Only ${stockQuantity} left`;
  return 'In stock';
}

export function stockTone(stockQuantity) {
  if (stockQuantity <= 0) return 'danger';
  if (stockQuantity <= 5) return 'warning';
  return 'success';
}
