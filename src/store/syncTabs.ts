type PersistedStore = { persist: { rehydrate: () => void | Promise<void>; getOptions: () => { name?: string } } }

/**
 * Keeps a saved store in step across browser tabs, so an order placed in the
 * shop tab appears in an open dashboard tab, and neither overwrites the other.
 */
export function syncTabs(store: PersistedStore) {
  window.addEventListener('storage', (e) => {
    if (e.key === store.persist.getOptions().name) void store.persist.rehydrate()
  })
}
