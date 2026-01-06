/**
 * Format price with currency symbol
 * @param {number} price - Price amount
 * @param {string} currency - Currency code (default: 'INR')
 * @returns {string} Formatted price string
 */
export const formatPrice = (price, currency = 'INR') => {
  if (typeof price !== 'number') return ''

  const formatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })

  return formatter.format(price)
}
