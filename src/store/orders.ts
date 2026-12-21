import { useMemo, useState } from 'react'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { sampleOrders } from '@/data/sampleOrders'
import { useCatalogue } from '@/store/catalogue'
import { syncTabs } from '@/store/syncTabs'

export type PaymentMethod = 'upi' | 'card' | 'wallet'
export type OrderStatus = 'new' | 'baking' | 'out-for-delivery' | 'delivered' | 'cancelled'

export type Order = {
  id: string
  createdAt: string
  customer: { name: string; phone: string; address: string; area: string; pin: string }
  delivery: { date: string; slot: string; note: string }
  items: Array<{ productId: string; name: string; variant: string; eggless: boolean; qty: number; total: number }>
  subtotal: number
  deliveryFee: number
  total: number
  /** `label` is display-safe, e.g. "Card ending 1111". Full card details are never stored. */
  payment: { method: PaymentMethod; label: string; status: 'paid' | 'refunded' }
  status: OrderStatus
  /** Generated history that makes the dashboard look lived-in. */
  sample?: boolean
}

type Change = { status?: OrderStatus; refunded?: boolean }

type OrdersState = {
  orders: Order[]
  /** Dashboard updates by order id. Kept apart so they also work for sample orders. */
  changes: Record<string, Change>
  place: (order: Order) => void
  setStatus: (id: string, status: OrderStatus) => void
  refund: (order: Order) => void
  reset: () => void
}

/** Demo orders, kept in this browser. */
export const useOrders = create<OrdersState>()(
  persist(
    (set) => ({
      orders: [],
      changes: {},
      place: (order) => {
        set((s) => ({ orders: [order, ...s.orders] }))
        useCatalogue.getState().takeStock(order.items)
      },
      setStatus: (id, status) => set((s) => ({ changes: { ...s.changes, [id]: { ...s.changes[id], status } } })),
      refund: (order) => {
        const delivered = order.status === 'delivered'
        set((s) => ({
          changes: { ...s.changes, [order.id]: { refunded: true, status: delivered ? 'delivered' : 'cancelled' } },
        }))
        // Only bakes that never left, and that really came out of stock, go back on the shelf.
        if (!order.sample && order.status === 'new') useCatalogue.getState().returnStock(order.items)
      },
      reset: () => set({ orders: [], changes: {} }),
    }),
    { name: 'cc-orders' },
  ),
)
syncTabs(useOrders)

export const newOrderId = () => `CC-${Date.now().toString(36).slice(-6).toUpperCase()}`

/** Real and sample orders together, newest first, with dashboard changes applied. */
export function useAllOrders(): Order[] {
  const orders = useOrders((s) => s.orders)
  const changes = useOrders((s) => s.changes)
  const [samples] = useState(() => sampleOrders(new Date()))
  return useMemo(
    () =>
      [...orders, ...samples]
        .map((o) => {
          const c = changes[o.id]
          if (!c) return o
          return { ...o, status: c.status ?? o.status, payment: { ...o.payment, status: c.refunded ? ('refunded' as const) : o.payment.status } }
        })
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    [orders, samples, changes],
  )
}
