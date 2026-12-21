import { create } from 'zustand'
import type { Range } from '@/lib/analytics'

type AdminUi = { range: Range; setRange: (r: Range) => void; orderId: string | null; openOrder: (id: string) => void; closeOrder: () => void }

export const useAdminUi = create<AdminUi>()((set) => ({
  range: 7,
  setRange: (range) => set({ range }),
  orderId: null,
  openOrder: (orderId) => set({ orderId }),
  closeOrder: () => set({ orderId: null }),
}))
