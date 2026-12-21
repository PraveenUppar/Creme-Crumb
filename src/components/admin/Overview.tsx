import { ArrowDownRightIcon, ArrowUpRightIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import BarList from '@/components/admin/BarList'
import OrderList from '@/components/admin/OrderList'
import { isActive } from '@/components/admin/orderStatus'
import RevenueChart from '@/components/admin/RevenueChart'
import { PageHeader, Panel, RangeToggle } from '@/components/admin/ui'
import { summarise } from '@/lib/analytics'
import { formatPrice } from '@/lib/format'
import { useAdminUi } from '@/store/adminUi'
import { LOW_STOCK, useAllProducts } from '@/store/catalogue'
import type { Order } from '@/store/orders'

const linkStyle = 'inline-flex h-11 items-center text-sm font-semibold text-primary underline-offset-4 hover:underline md:h-8'

export default function Overview({ orders }: { orders: Order[] }) {
  const range = useAdminUi((s) => s.range)
  const s = summarise(orders, range, new Date())
  const lowStock = useAllProducts().filter((p) => !p.hidden && p.stock <= LOW_STOCK).sort((a, b) => a.stock - b.stock)
  const active = orders.filter(isActive)
  const stats = [
    { label: 'Orders', value: s.orderCount },
    { label: 'Average order', value: formatPrice(s.average) },
    { label: 'Items sold', value: s.items },
  ]

  return (
    <>
      <PageHeader title="Overview"><RangeToggle /></PageHeader>
      <div className="grid gap-4 lg:grid-cols-3">
        <Panel className="lg:col-span-2">
          <p className="text-sm text-muted-foreground">Revenue</p>
          <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <p className="text-5xl font-semibold tracking-tight">{formatPrice(s.revenue)}</p>
            {s.change !== null && (
              <p className="inline-flex items-center gap-1 text-sm">
                {s.change >= 0 ? <ArrowUpRightIcon className="size-4 text-success" /> : <ArrowDownRightIcon className="size-4 text-destructive" />}
                <span className="font-semibold">{s.change >= 0 ? 'Up' : 'Down'} {Math.abs(Math.round(s.change * 100))}%</span>
                <span className="text-muted-foreground">on the {range} days before</span>
              </p>
            )}
          </div>
          <dl className="mt-5 mb-6 grid grid-cols-3 gap-4 border-y border-border py-4">
            {stats.map(({ label, value }) => (
              <div key={label}>
                <dt className="text-xs text-muted-foreground sm:text-sm">{label}</dt>
                <dd className="mt-0.5 text-lg font-semibold sm:text-xl">{value}</dd>
              </div>
            ))}
          </dl>
          <RevenueChart days={s.days} />
        </Panel>

        <div className="grid min-w-0 content-start gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <Panel title="Best sellers">
            <BarList rows={s.bestSellers.map((b) => ({ id: b.id, label: b.name, value: b.qty, display: `${b.qty} sold` }))} />
          </Panel>
          <Panel title="Running low" action={<Link to="/admin/inventory" className={linkStyle}>Restock</Link>}>
            {lowStock.length === 0 ? (
              <p className="text-muted-foreground">Everything is well stocked.</p>
            ) : (
              <ul className="space-y-3 text-sm">
                {lowStock.slice(0, 5).map((p) => (
                  <li key={p.id} className="flex justify-between gap-3">
                    <span className="truncate">{p.name}</span>
                    <span className="tabular font-semibold whitespace-nowrap">{p.stock === 0 ? 'Sold out' : `${p.stock} left`}</span>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        </div>

        <Panel title="Orders to finish" className="lg:col-span-3" action={<Link to="/admin/orders" className={linkStyle}>See all {active.length}</Link>}>
          {active.length === 0 ? <p className="text-muted-foreground">Nothing waiting. Time for a coffee.</p> : <OrderList orders={active.slice(0, 6)} />}
        </Panel>
      </div>
    </>
  )
}
