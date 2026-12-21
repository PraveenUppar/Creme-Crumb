import { dateKey } from '@/lib/delivery'
import type { Order, PaymentMethod } from '@/store/orders'

export type Range = 7 | 30
export type DayTotal = { key: string; date: Date; value: number; orders: number }

const dayStart = (now: Date, back: number) => new Date(now.getFullYear(), now.getMonth(), now.getDate() - back)
const sum = (orders: Order[]) => orders.reduce((s, o) => s + o.total, 0)
export const isPaid = (o: Order) => o.payment.status === 'paid'

/** Orders placed in the last `range` days, today included. */
export const inRange = (orders: Order[], range: Range, now: Date) => {
  const from = dayStart(now, range - 1)
  return orders.filter((o) => new Date(o.createdAt) >= from)
}

export function summarise(orders: Order[], range: Range, now: Date) {
  const current = inRange(orders, range, now)
  const paid = current.filter(isPaid)
  // Both periods end at this time of day, so a part-finished today compares fairly.
  const previousEnd = now.getTime() - range * 86_400_000
  const previousStart = dayStart(now, range * 2 - 1).getTime()
  const previous = orders.filter((o) => {
    const t = new Date(o.createdAt).getTime()
    return isPaid(o) && t >= previousStart && t <= previousEnd
  })
  const revenue = sum(paid)
  const before = sum(previous)

  const days: DayTotal[] = Array.from({ length: range }, (_, i) => {
    const date = dayStart(now, range - 1 - i)
    return { key: dateKey(date), date, value: 0, orders: 0 }
  })
  const byDay = new Map(days.map((d) => [d.key, d]))
  const sold = new Map<string, { id: string; name: string; qty: number }>()
  const methods: Record<PaymentMethod, number> = { upi: 0, card: 0, wallet: 0 }
  let items = 0

  for (const o of paid) {
    const day = byDay.get(dateKey(new Date(o.createdAt)))
    if (day) {
      day.value += o.total
      day.orders += 1
    }
    methods[o.payment.method] += o.total
    for (const i of o.items) {
      items += i.qty
      const s = sold.get(i.productId) ?? { id: i.productId, name: i.name, qty: 0 }
      sold.set(i.productId, { ...s, qty: s.qty + i.qty })
    }
  }

  return {
    revenue,
    change: before > 0 ? (revenue - before) / before : null,
    orderCount: paid.length,
    average: paid.length ? Math.round(revenue / paid.length) : 0,
    items,
    days,
    methods,
    refunded: sum(current.filter((o) => !isPaid(o))),
    bestSellers: [...sold.values()].sort((a, b) => b.qty - a.qty).slice(0, 5),
  }
}
