import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type PaymentMethod = 'upi' | 'card' | 'wallet'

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
  payment: { method: PaymentMethod; label: string; status: 'paid' }
  status: 'new' | 'baking' | 'out-for-delivery' | 'delivered'
}

type OrdersState = { orders: Order[]; place: (order: Order) => void }

/** Demo orders, kept in this browser. The admin dashboard reads from here. */
export const useOrders = create<OrdersState>()(
  persist((set) => ({ orders: [], place: (order) => set((s) => ({ orders: [order, ...s.orders] })) }), { name: 'cc-orders' }),
)

export const newOrderId = () => `CC-${Date.now().toString().slice(-6)}`
