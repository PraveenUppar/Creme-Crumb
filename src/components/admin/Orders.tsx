import { useState } from 'react'
import OrderList from '@/components/admin/OrderList'
import { isActive, statusInfo } from '@/components/admin/orderStatus'
import { Chips, Empty, PageHeader, Panel, SearchBox } from '@/components/admin/ui'
import type { Order, OrderStatus } from '@/store/orders'

type Filter = 'active' | 'all' | OrderStatus

const filters: Array<{ id: Filter; label: string }> = [
  { id: 'active', label: 'To finish' },
  ...(Object.keys(statusInfo) as OrderStatus[]).map((id) => ({ id, label: statusInfo[id].label })),
  { id: 'all', label: 'All' },
]

const matches = (o: Order, f: Filter) => f === 'all' || (f === 'active' ? isActive(o) : o.status === f)

export default function Orders({ orders }: { orders: Order[] }) {
  const [filter, setFilter] = useState<Filter>('active')
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const found = q ? orders.filter((o) => [o.id, o.customer.name, o.customer.phone, o.customer.area, ...o.items.map((i) => i.name)].some((t) => t.toLowerCase().includes(q))) : orders
  const list = found.filter((o) => matches(o, filter))

  return (
    <>
      <PageHeader title="Orders"><SearchBox value={query} onChange={setQuery} placeholder="Search name, order or bake" /></PageHeader>
      <Chips label="Order status" options={filters.map((f) => ({ ...f, count: found.filter((o) => matches(o, f.id)).length }))} value={filter} onChange={setFilter} />
      <Panel className="mt-4 py-2 md:py-3">
        {list.length === 0 ? <Empty>{q ? `No orders here match “${query.trim()}”.` : 'No orders here right now.'}</Empty> : <OrderList key={filter + q} orders={list} />}
      </Panel>
    </>
  )
}
