import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import StorePage from '@/pages/StorePage'

// Admin is loaded only when visited, keeping the storefront fast on phones.
const AdminPage = lazy(() => import('@/pages/AdminPage'))

/**
 * One app, no page reloads:
 *  /       → storefront (single scrolling page; cart + checkout open as sheets)
 *  /admin  → owner dashboard (payments, orders, inventory)
 */
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<StorePage />} />
      <Route
        path="/admin/*"
        element={
          <Suspense fallback={<div className="min-h-dvh bg-muted" />}>
            <AdminPage />
          </Suspense>
        }
      />
      <Route path="*" element={<StorePage />} />
    </Routes>
  )
}
