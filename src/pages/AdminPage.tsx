import { useEffect, useState } from 'react'
import { ArrowUpRightIcon, CakeSliceIcon, ClipboardListIcon, CreditCardIcon, LayoutDashboardIcon, RotateCcwIcon } from 'lucide-react'
import { Link, Navigate, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { toast } from 'sonner'
import Confirm from '@/components/admin/Confirm'
import Inventory from '@/components/admin/Inventory'
import OrderSheet from '@/components/admin/OrderSheet'
import Orders from '@/components/admin/Orders'
import Overview from '@/components/admin/Overview'
import Payments from '@/components/admin/Payments'
import Logo from '@/components/brand/Logo'
import { Toaster } from '@/components/ui/sonner'
import { cn } from '@/lib/utils'
import { useAdminUi } from '@/store/adminUi'
import { useCatalogue } from '@/store/catalogue'
import { useAllOrders, useOrders } from '@/store/orders'

const tabs = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboardIcon },
  { to: '/admin/orders', label: 'Orders', icon: ClipboardListIcon },
  { to: '/admin/payments', label: 'Payments', icon: CreditCardIcon },
  { to: '/admin/inventory', label: 'Inventory', icon: CakeSliceIcon },
]

export default function AdminPage() {
  const orders = useAllOrders()
  const { pathname } = useLocation()
  const closeOrder = useAdminUi((s) => s.closeOrder)
  const resetOrders = useOrders((s) => s.reset)
  const resetCatalogue = useCatalogue((s) => s.reset)
  const [resetting, setResetting] = useState(false)
  const newCount = orders.filter((o) => o.status === 'new').length

  useEffect(() => {
    window.scrollTo(0, 0)
    closeOrder()
  }, [pathname, closeOrder])

  return (
    <div className="min-h-dvh md:pl-60">
      {/* Side menu on desktop, bottom bar on phones */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r border-border bg-sidebar p-5 md:flex">
        <Logo className="px-3 pt-2" />
        <nav aria-label="Dashboard" className="mt-9 space-y-1">
          {tabs.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end
              className={({ isActive }) =>
                cn('flex h-11 items-center gap-3 rounded-2xl px-3 text-sm font-semibold transition-colors', isActive ? 'bg-rose-soft text-cocoa' : 'text-cocoa-soft hover:bg-muted hover:text-cocoa')
              }
            >
              <Icon className="size-[1.15rem]" strokeWidth={1.8} /> {label}
              {label === 'Orders' && newCount > 0 && (
                <span className="tabular ml-auto rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">{newCount}<span className="sr-only"> new</span></span>
              )}
            </NavLink>
          ))}
        </nav>
        <Link to="/" className="mt-auto flex h-11 items-center gap-2 px-3 text-sm font-semibold text-primary underline-offset-4 hover:underline">
          View shop <ArrowUpRightIcon className="size-4" />
        </Link>
      </aside>

      <header className="flex h-16 items-center justify-between px-4 md:hidden">
        <Logo />
        <Link to="/" className="flex h-11 items-center gap-1 text-sm font-semibold text-primary">
          View shop <ArrowUpRightIcon className="size-4" />
        </Link>
      </header>

      <main className="mx-auto max-w-6xl px-4 pt-2 pb-28 md:px-8 md:pt-9 md:pb-12">
        <Routes>
          <Route index element={<Overview orders={orders} />} />
          <Route path="orders" element={<Orders orders={orders} />} />
          <Route path="payments" element={<Payments orders={orders} />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Routes>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-4 text-sm text-muted-foreground">
          <p>Demo dashboard. Past orders are sample data, and orders placed in the shop join them.</p>
          <button type="button" onClick={() => setResetting(true)} className="inline-flex h-11 items-center gap-2 font-semibold hover:text-cocoa">
            <RotateCcwIcon className="size-4" /> Reset demo
          </button>
        </div>
      </main>

      <nav aria-label="Dashboard" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-border bg-card pb-[env(safe-area-inset-bottom)] md:hidden">
        {tabs.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} end className={({ isActive }) => cn('relative flex h-16 flex-col items-center justify-center gap-1 text-xs font-semibold', isActive ? 'text-primary' : 'text-muted-foreground')}>
            <Icon className="size-5" strokeWidth={1.8} /> {label}
            {label === 'Orders' && newCount > 0 && (
              <span className="tabular absolute top-1.5 left-1/2 ml-1.5 rounded-full bg-primary px-1.5 text-xs text-primary-foreground">{newCount}<span className="sr-only"> new</span></span>
            )}
          </NavLink>
        ))}
      </nav>

      <OrderSheet orders={orders} />
      <Confirm
        open={resetting}
        title="Reset the demo?"
        description="This removes orders placed in this browser and undoes every stock, price and product change."
        action="Reset demo"
        onClose={() => setResetting(false)}
        onConfirm={() => {
          resetOrders()
          resetCatalogue()
          toast.success('Demo reset')
        }}
      />
      <Toaster position="top-center" />
    </div>
  )
}
