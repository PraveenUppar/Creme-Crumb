import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { products, type Product, type Variant } from '@/data/products'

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
  add: (productId: string, variantId: string, eggless?: boolean, qty?: number) => void
  setQty: (key: string, qty: number) => void
  remove: (key: string) => void
  clear: () => void
}

export const EGGLESS_SURCHARGE = 100
export const FREE_DELIVERY_FROM = 999
export const DELIVERY_FEE = 79

const lineKey = (productId: string, variantId: string, eggless: boolean) =>
  `${productId}:${variantId}:${eggless ? 'eggless' : 'regular'}`

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      isOpen: false,
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      setOpen: (isOpen) => set({ isOpen }),
      add: (productId, variantId, eggless = false, qty = 1) =>
        set((s) => {
          const key = lineKey(productId, variantId, eggless)
          const existing = s.lines.find((l) => l.key === key)
          return {
            lines: existing
              ? s.lines.map((l) => (l.key === key ? { ...l, qty: Math.min(l.qty + qty, 20) } : l))
              : [...s.lines, { key, productId, variantId, eggless, qty }],
          }
        }),
      setQty: (key, qty) =>
        set((s) => ({
          lines: qty <= 0 ? s.lines.filter((l) => l.key !== key) : s.lines.map((l) => (l.key === key ? { ...l, qty: Math.min(qty, 20) } : l)),
        })),
      remove: (key) => set((s) => ({ lines: s.lines.filter((l) => l.key !== key) })),
      clear: () => set({ lines: [] }),
    }),
    { name: 'cc-cart', partialize: (s) => ({ lines: s.lines }) },
  ),
)

export type ResolvedLine = CartLine & { product: Product; variant: Variant; unitPrice: number; total: number }

export function resolveLines(lines: CartLine[]): ResolvedLine[] {
  return lines.flatMap((line) => {
    const product = products.find((p) => p.id === line.productId)
    const variant = product?.variants.find((v) => v.id === line.variantId)
    if (!product || !variant) return []
    const unitPrice = variant.price + (line.eggless ? EGGLESS_SURCHARGE : 0)
    return [{ ...line, product, variant, unitPrice, total: unitPrice * line.qty }]
  })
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
  const resolved = resolveLines(lines)
  return { lines: resolved, ...cartTotals(resolved) }
}
