import { brand } from './brand'

const inr = new Intl.NumberFormat(brand.locale, {
  style: 'currency',
  currency: brand.currency,
  maximumFractionDigits: 0,
})

/** formatPrice(1499) -> "₹1,499" */
export const formatPrice = (amount: number) => inr.format(amount)

const compact = new Intl.NumberFormat(brand.locale, { style: 'currency', currency: brand.currency, notation: 'compact', maximumFractionDigits: 1 })

/** formatCompact(12500) -> "₹12.5K". For chart axes. */
export const formatCompact = (amount: number) => compact.format(amount)
