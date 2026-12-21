import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Product, Variant } from '@/data/products'
import { getShopProducts, useShopProducts } from '@/store/catalogue'
import { syncTabs } from '@/store/syncTabs'

export type CartLine = {
  key: string
  productId: string
  variantId: string
  eggless: boolean
  qty: number
}

type CartState = {
  lines: CartLine[]
  isOpen: boolean
  open: () => void
  close: () => void
  setOpen: (open: boolean) => void
  /** Adds as many as stock allows and returns how many went in. */
  add: (productId: string, variantId: string, eggless?: boolean, qty?: number) => number
  setQty: (key: string, qty: number) => void
  remove: (key: string) => void
  clear: () => void
}

export const EGGLESS_SURCHARGE = 100
export const FREE_DELIVERY_FROM = 999
export const DELIVERY_FEE = 79
const MAX_PER_LINE = 20

const lineKey = (productId: string, variantId: string, eggless: boolean) =>
  `${productId}:${variantId}:${eggless ? 'eggless' : 'regular'}`

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      isOpen: false,
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      setOpen: (isOpen) => set({ isOpen }),
      add: (productId, variantId, eggless = false, qty = 1) => {
        const products = getShopProducts()
        const inCart = resolveLines(get().lines, products)
        const amount = Math.min(qty, roomFor(productId, inCart, products))
        if (amount <= 0) return 0
        set((s) => {
          const key = lineKey(productId, variantId, eggless)
          const existing = s.lines.find((l) => l.key === key)
          return {
            lines: existing
              ? s.lines.map((l) => (l.key === key ? { ...l, qty: Math.min(l.qty + amount, MAX_PER_LINE) } : l))
              : [...s.lines, { key, productId, variantId, eggless, qty: amount }],
          }
        })
        return amount
      },
      setQty: (key, qty) =>
        set((s) => ({
          lines: qty <= 0 ? s.lines.filter((l) => l.key !== key) : s.lines.map((l) => (l.key === key ? { ...l, qty: Math.min(qty, MAX_PER_LINE) } : l)),
        })),
      remove: (key) => set((s) => ({ lines: s.lines.filter((l) => l.key !== key) })),
      clear: () => set({ lines: [] }),
    }),
    { name: 'cc-cart', partialize: (s) => ({ lines: s.lines }) },
  ),
)
syncTabs(useCart)

export type ResolvedLine = CartLine & { product: Product; variant: Variant; unitPrice: number; total: number; atMax: boolean }

/** Matches cart lines to live products, never offering more than is in stock. */
export function resolveLines(lines: CartLine[], products: Product[]): ResolvedLine[] {
  const left = new Map(products.map((p) => [p.id, p.stock]))
  const resolved = lines.flatMap((line) => {
    const product = products.find((p) => p.id === line.productId)
    const variant = product?.variants.find((v) => v.id === line.variantId)
    if (!product || !variant) return []
    const stock = left.get(product.id) ?? 0
    const qty = Math.min(line.qty, stock)
    if (qty === 0) return []
    left.set(product.id, stock - qty)
    const unitPrice = variant.price + (line.eggless ? EGGLESS_SURCHARGE : 0)
    return [{ ...line, qty, product, variant, unitPrice, total: unitPrice * qty }]
  })
  return resolved.map((l) => ({ ...l, atMax: l.qty >= MAX_PER_LINE || left.get(l.productId) === 0 }))
}

/** How many more of a product can go in the cart. */
export function roomFor(productId: string, inCart: ResolvedLine[], products: Product[]) {
  const stock = products.find((p) => p.id === productId)?.stock ?? 0
  return stock - inCart.reduce((sum, l) => (l.productId === productId ? sum + l.qty : sum), 0)
}

export function cartTotals(lines: ResolvedLine[]) {
  const subtotal = lines.reduce((sum, l) => sum + l.total, 0)
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE
  const count = lines.reduce((sum, l) => sum + l.qty, 0)
  return { subtotal, delivery, total: subtotal + delivery, count }
}

/** Convenience hook: resolved lines + totals. */
export function useCartSummary() {
  const lines = useCart((s) => s.lines)
  const resolved = resolveLines(lines, useShopProducts())
  return { lines: resolved, ...cartTotals(resolved) }
}
