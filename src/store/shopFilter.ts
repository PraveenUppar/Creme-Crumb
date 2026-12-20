import { create } from 'zustand'
import type { CategoryId } from '@/data/products'

type ShopFilter = {
  category: CategoryId | 'all'
  setCategory: (c: CategoryId | 'all') => void
  quickViewId: string | null
  openQuickView: (id: string) => void
  closeQuickView: () => void
}

export const useShopFilter = create<ShopFilter>()((set) => ({
  category: 'all',
  setCategory: (category) => set({ category }),
  quickViewId: null,
  openQuickView: (quickViewId) => set({ quickViewId }),
  closeQuickView: () => set({ quickViewId: null }),
}))
