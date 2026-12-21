import { useState } from 'react'
import BarList from '@/components/admin/BarList'
import OrderList from '@/components/admin/OrderList'
import { Chips, Empty, PageHeader, Panel, RangeToggle } from '@/components/admin/ui'
import { inRange, summarise } from '@/lib/analytics'
import { formatPrice } from '@/lib/format'
import { useAdminUi } from '@/store/adminUi'
import type { Order, PaymentMethod } from '@/store/orders'

const methodNames: Record<PaymentMethod, string> = { upi: 'UPI', card: 'Card', wallet: 'Wallet' }
const methods = Object.keys(methodNames) as PaymentMethod[]
type Filter = 'all' | PaymentMethod | 'refunded'

const filters: Array<{ id: Filter; label: string }> = [
  { id: 'all', label: 'All' },
  ...methods.map((id) => ({ id, label: methodNames[id] })),
  { id: 'refunded', label: 'Refunded' },
]

export default function Payments({ orders }: { orders: Order[] }) {
  const range = useAdminUi((s) => s.range)
  const [filter, setFilter] = useState<Filter>('all')
  const now = new Date()
  const s = summarise(orders, range, now)
  const list = inRange(orders, range, now).filter((o) => filter === 'all' || (filter === 'refunded' ? o.payment.status === 'refunded' : o.payment.method === filter))

  return (
    <>
      <PageHeader title="Payments"><RangeToggle /></PageHeader>
      <div className="grid gap-4 md:grid-cols-2">
        <Panel>
          <p className="text-sm text-muted-foreground">Received</p>
          <p className="mt-1 text-5xl font-semibold tracking-tight">{formatPrice(s.revenue)}</p>
          <p className="mt-5 border-t border-border pt-4">
            <span className="font-semibold">{formatPrice(s.refunded)}</span> <span className="text-muted-foreground">refunded in the same period</span>
          </p>
        </Panel>
        <Panel title="How people pay">
          <BarList rows={methods.map((m) => ({ id: m, label: methodNames[m], value: s.methods[m], display: formatPrice(s.methods[m]) }))} />
        </Panel>
      </div>
      <div className="mt-6">
        <Chips label="Payment type" options={filters} value={filter} onChange={setFilter} />
      </div>
      <Panel className="mt-4 py-2 md:py-3">
        {list.length === 0 ? <Empty>No payments here in this period.</Empty> : <OrderList key={filter + range} orders={list} show="payment" />}
      </Panel>
    </>
  )
}
