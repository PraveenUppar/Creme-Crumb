import { BanIcon, BikeIcon, CheckIcon, CookingPotIcon, SparklesIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Order, OrderStatus } from '@/store/orders'

export const statusInfo: Record<OrderStatus, { label: string; icon: typeof CheckIcon; className: string }> = {
  new: { label: 'New', icon: SparklesIcon, className: 'bg-rose' },
  baking: { label: 'Baking', icon: CookingPotIcon, className: 'bg-gold/40' },
  'out-for-delivery': { label: 'On its way', icon: BikeIcon, className: 'bg-pistachio/60' },
  delivered: { label: 'Delivered', icon: CheckIcon, className: 'bg-muted' },
  cancelled: { label: 'Cancelled', icon: BanIcon, className: 'bg-destructive/15' },
}

/** The single next step for an order, if there is one. */
export const nextStep: Partial<Record<OrderStatus, { to: OrderStatus; action: string }>> = {
  new: { to: 'baking', action: 'Start baking' },
  baking: { to: 'out-for-delivery', action: 'Send out' },
  'out-for-delivery': { to: 'delivered', action: 'Mark delivered' },
}

export const isActive = (o: Order) => o.status in nextStep

export function StatusBadge({ status }: { status: OrderStatus }) {
  const { label, icon: Icon, className } = statusInfo[status]
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-cocoa', className)}>
      <Icon className="size-3.5" /> {label}
    </span>
  )
}

const when = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })
export const formatWhen = (iso: string) => when.format(new Date(iso))

export const itemSummary = (o: Order) => o.items.map((i) => (i.qty > 1 ? `${i.qty} × ${i.name}` : i.name)).join(', ')
