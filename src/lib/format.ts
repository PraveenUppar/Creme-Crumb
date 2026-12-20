import { brand } from './brand'

const inr = new Intl.NumberFormat(brand.locale, {
  style: 'currency',
  currency: brand.currency,
  maximumFractionDigits: 0,
})

/** formatPrice(1499) -> "₹1,499" */
export const formatPrice = (amount: number) => inr.format(amount)
