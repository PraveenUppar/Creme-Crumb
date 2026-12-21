import { useMemo } from 'react'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { products as baseProducts, type Product } from '@/data/products'
import { syncTabs } from '@/store/syncTabs'

type StockItem = { productId: string; qty: number }

type CatalogueState = {
  /** Owner's changes to the built-in products, by product id. */
  edits: Record<string, Partial<Product>>
  /** Products the owner created. */
  added: Product[]
  save: (product: Product) => void
  patch: (id: string, change: Partial<Product>) => void
  removeAdded: (id: string) => void
  takeStock: (items: StockItem[]) => void
  returnStock: (items: StockItem[]) => void
  reset: () => void
}

export const LOW_STOCK = 5

const merge = (s: Pick<CatalogueState, 'edits' | 'added'>): Product[] => [
  ...s.added,
  ...baseProducts.map((p) => (s.edits[p.id] ? { ...p, ...s.edits[p.id] } : p)),
]

export const useCatalogue = create<CatalogueState>()(
  persist(
    (set, get) => {
      const changeStock = (items: StockItem[], sign: 1 | -1) => {
        for (const { productId, qty } of items) {
          const product = merge(get()).find((p) => p.id === productId)
          if (product) get().patch(productId, { stock: Math.max(0, product.stock + sign * qty) })
        }
      }
      return {
        edits: {},
        added: [],
        save: (product) => {
          if (baseProducts.some((p) => p.id === product.id) || get().added.some((p) => p.id === product.id)) get().patch(product.id, product)
          else set((s) => ({ added: [product, ...s.added] }))
        },
        patch: (id, change) =>
          set((s) =>
            s.added.some((p) => p.id === id)
              ? { added: s.added.map((p) => (p.id === id ? { ...p, ...change } : p)) }
              : { edits: { ...s.edits, [id]: { ...s.edits[id], ...change } } },
          ),
        removeAdded: (id) => set((s) => ({ added: s.added.filter((p) => p.id !== id) })),
        takeStock: (items) => changeStock(items, -1),
        returnStock: (items) => changeStock(items, 1),
        reset: () => set({ edits: {}, added: [] }),
      }
    },
    { name: 'cc-catalogue' },
  ),
)
syncTabs(useCatalogue)

const visible = (products: Product[]) => products.filter((p) => !p.hidden)

/** Products customers can see right now, outside React. */
export const getShopProducts = () => visible(merge(useCatalogue.getState()))

/** Every product, including hidden ones. For the dashboard. */
export function useAllProducts() {
  const edits = useCatalogue((s) => s.edits)
  const added = useCatalogue((s) => s.added)
  return useMemo(() => merge({ edits, added }), [edits, added])
}

/** Products customers can see. */
export function useShopProducts() {
  const all = useAllProducts()
  return useMemo(() => visible(all), [all])
}
