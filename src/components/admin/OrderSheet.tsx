import { useState } from 'react'
import { PhoneIcon } from 'lucide-react'
import { toast } from 'sonner'
import Confirm from '@/components/admin/Confirm'
import { formatWhen, isActive, nextStep, StatusBadge, statusInfo } from '@/components/admin/orderStatus'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet'
import { formatDeliveryDate } from '@/lib/delivery'
import { formatPrice } from '@/lib/format'
import { useAdminUi } from '@/store/adminUi'
import { useOrders, type Order } from '@/store/orders'

export default function OrderSheet({ orders }: { orders: Order[] }) {
  const { orderId, closeOrder } = useAdminUi()
  const setStatus = useOrders((s) => s.setStatus)
  const refund = useOrders((s) => s.refund)
  const [confirming, setConfirming] = useState(false)
  const order = orders.find((o) => o.id === orderId)
  const next = order && nextStep[order.status]
  const refundLabel = order && isActive(order) ? 'Cancel and refund' : 'Refund'

  return (
    <Sheet open={!!order} onOpenChange={(o) => !o && closeOrder()}>
      <SheetContent side="right" className="gap-0 border-none bg-cream p-0 data-[side=right]:w-full data-[side=right]:sm:max-w-md">
        {order && (
          <>
            <div className="flex-1 space-y-7 overflow-y-auto p-6">
              <div className="pr-10">
                <SheetTitle className="text-3xl font-medium">{order.customer.name}</SheetTitle>
                <SheetDescription className="tabular mt-1 mb-3">{order.id}, placed {formatWhen(order.createdAt)}</SheetDescription>
                <StatusBadge status={order.status} />
              </div>

              <div>
                <h3 className="mb-1.5 text-lg font-medium">Delivery</h3>
                <p>{formatDeliveryDate(order.delivery.date)}, <span className="tabular">{order.delivery.slot}</span></p>
                <p className="text-muted-foreground">{order.customer.address}, {order.customer.area} {order.customer.pin}</p>
                <a href={`tel:+91${order.customer.phone}`} className="tabular mt-1 inline-flex h-11 items-center gap-2 font-semibold text-primary">
                  <PhoneIcon className="size-4" /> +91 {order.customer.phone}
                </a>
                {order.delivery.note && <p className="mt-1 rounded-2xl bg-rose-soft p-4">Card message: “{order.delivery.note}”</p>}
              </div>

              <div>
                <h3 className="mb-2 text-lg font-medium">Items</h3>
                <ul className="tabular space-y-3 rounded-3xl bg-card p-5 ring-1 ring-border">
                  {order.items.map((i) => (
                    <li key={`${i.productId}-${i.variant}-${i.eggless}`} className="flex justify-between gap-4">
                      <span>
                        {i.qty} × {i.name}
                        <span className="block text-xs text-muted-foreground">{i.variant}{i.eggless && ', eggless'}</span>
                      </span>
                      <span>{formatPrice(i.total)}</span>
                    </li>
                  ))}
                  <li className="flex justify-between border-t border-border pt-3 text-muted-foreground">
                    <span>Delivery</span>
                    <span>{order.deliveryFee ? formatPrice(order.deliveryFee) : 'Free'}</span>
                  </li>
                  <li className="flex justify-between text-base font-semibold">
                    <span>Total</span>
                    <span>{formatPrice(order.total)}</span>
                  </li>
                </ul>
                <p className="mt-3 text-muted-foreground">{order.payment.status === 'paid' ? 'Paid' : 'Refunded'}, {order.payment.label}</p>
              </div>
            </div>

            {(next || order.payment.status === 'paid') && (
              <div className="flex gap-3 border-t border-border bg-card p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
                {order.payment.status === 'paid' && (
                  <Button variant="outline" className="h-12 flex-1 rounded-full" onClick={() => setConfirming(true)}>{refundLabel}</Button>
                )}
                {next && (
                  <Button
                    className="h-12 flex-1 rounded-full"
                    onClick={() => {
                      setStatus(order.id, next.to)
                      toast.success(`${order.id}: ${statusInfo[next.to].label.toLowerCase()}`)
                    }}
                  >
                    {next.action}
                  </Button>
                )}
              </div>
            )}
            <Confirm
              open={confirming}
              title={`Refund ${formatPrice(order.total)}?`}
              description={`${order.customer.name} gets the full amount back${isActive(order) ? ' and the order is cancelled' : ''}. This is a demo, so no money moves.`}
              action={refundLabel}
              onClose={() => setConfirming(false)}
              onConfirm={() => {
                refund(order)
                toast.success(`${formatPrice(order.total)} refunded to ${order.customer.name}`)
              }}
            />
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
