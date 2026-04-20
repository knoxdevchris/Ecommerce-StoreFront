const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

export const formatPrice = (value) => {
  const num = typeof value === 'number' ? value : Number(value)
  if (Number.isNaN(num)) return currency.format(0)
  return currency.format(num)
}
