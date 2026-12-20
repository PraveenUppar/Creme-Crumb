import { Route, Routes } from 'react-router-dom'
import StorePage from '@/pages/StorePage'
import AdminPage from '@/pages/AdminPage'

/**
 * One app, no page reloads:
 *  /       → storefront (single scrolling page; cart + checkout open as sheets)
 *  /admin  → owner dashboard (payments, orders, inventory)
 */
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<StorePage />} />
      <Route path="/admin/*" element={<AdminPage />} />
      <Route path="*" element={<StorePage />} />
    </Routes>
  )
}
