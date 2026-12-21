import { useState } from 'react'
import { formatWhen, itemSummary, StatusBadge } from '@/components/admin/orderStatus'
import { formatPrice } from '@/lib/format'
import { cn } from '@/lib/utils'
import { useAdminUi } from '@/store/adminUi'
import type { Order } from '@/store/orders'

const PAGE = 20

/** Tappable order rows, used on Overview, Orders and Payments. */
export default function OrderList({ orders, show = 'items' }: { orders: Order[]; show?: 'items' | 'payment' }) {
  const openOrder = useAdminUi((s) => s.openOrder)
  const [limit, setLimit] = useState(PAGE)

  return (
    <>
      <ul className="-mx-2">
        {orders.slice(0, limit).map((o) => (
          <li key={o.id} className="border-b border-border last:border-0">
            <button
              type="button"
              onClick={() => openOrder(o.id)}
              className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 rounded-xl px-2 py-3.5 text-left transition-colors hover:bg-rose-soft/50 md:grid-cols-[minmax(0,1.1fr)_minmax(0,2fr)_7.5rem_5.5rem]"
            >
              <span className="min-w-0">
                <span className="block truncate font-semibold">{o.customer.name}</span>
                <span className="tabular block text-xs text-muted-foreground">{o.id}, {formatWhen(o.createdAt)}</span>
              </span>
              <span className={cn('tabular text-right font-semibold md:order-last', o.payment.status === 'refunded' && 'text-muted-foreground line-through')}>{formatPrice(o.total)}</span>
              <span className="min-w-0 truncate text-sm text-muted-foreground">{show === 'items' ? itemSummary(o) : o.payment.label}</span>
              <span className="justify-self-end md:justify-self-start">
                {show === 'items' ? (
                  <StatusBadge status={o.status} />
                ) : (
                  <span className={cn('rounded-full px-2.5 py-1 text-xs font-semibold', o.payment.status === 'paid' ? 'bg-pistachio/50' : 'bg-destructive/15')}>
                    {o.payment.status === 'paid' ? 'Paid' : 'Refunded'}
                  </span>
                )}
              </span>
            </button>
          </li>
        ))}
      </ul>
      {orders.length > limit && (
        <button type="button" onClick={() => setLimit((l) => l + PAGE)} className="mt-3 h-11 w-full rounded-full text-sm font-semibold text-primary hover:bg-rose-soft">
          Show more ({orders.length - limit} left)
        </button>
      )}
    </>
  )
}
