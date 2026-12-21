import { products } from '@/data/products'
import { dateKey, SLOTS } from '@/lib/delivery'
import type { Order, OrderStatus, PaymentMethod } from '@/store/orders'

/** Enough history to compare the last 30 days with the 30 before. */
const DAYS = 60

const people = ['Ananya Rao', 'Rohan Mehta', 'Priya Nair', 'Karthik Iyer', 'Meera Shah', 'Arjun Thomas', 'Divya Menon', 'Sana Khan', 'Vikram Joshi', 'Neha Kulkarni', 'Aditya Bose', 'Ishita Verma']
const places = [
  { area: 'Indiranagar', pin: '560038' },
  { area: 'Koramangala', pin: '560034' },
  { area: 'HSR Layout', pin: '560102' },
  { area: 'Whitefield', pin: '560066' },
  { area: 'Jayanagar', pin: '560041' },
]
const notes = ['', '', '', 'Happy birthday, Amma!', 'Congratulations to you both', 'Please ring the bell twice']

/** Small seeded generator: the same day always produces the same orders. */
function seeded(key: string) {
  let a = [...key].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261)
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Everyday bakes sell most; wedding cakes are rare.
const weighted = products.flatMap((p) => Array.from({ length: p.id === 'custom-wedding-tier' ? 1 : p.tags.includes('bestseller') ? 9 : 4 }, () => p))

function statusFor(date: string, startHour: number, now: Date): OrderStatus {
  const today = dateKey(now)
  if (date !== today) return date < today ? 'delivered' : 'new'
  if (now.getHours() >= startHour + 3) return 'delivered'
  return now.getHours() >= startHour ? 'out-for-delivery' : 'baking'
}

export function sampleOrders(now: Date): Order[] {
  const orders: Order[] = []

  for (let back = 0; back < DAYS; back++) {
    const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() - back)
    const key = dateKey(day)
    const rand = seeded(key)
    const pick = <T,>(list: readonly T[]) => list[Math.floor(rand() * list.length)]
    const weekend = day.getDay() === 0 || day.getDay() === 6
    const count = 4 + Math.floor(rand() * 5) + (weekend ? 4 : 0) + (back < 30 ? 1 : 0)

    for (let n = 0; n < count; n++) {
      const created = new Date(day)
      created.setHours(8 + Math.floor(rand() * 13), Math.floor(rand() * 60))

      const chosen = new Map(Array.from({ length: 1 + Math.floor(rand() * 3) }, () => pick(weighted)).map((p) => [p.id, p]))
      const items = [...chosen.values()].map((p) => {
        const variant = pick(p.variants)
        const qty = variant.price < 800 && rand() > 0.6 ? 2 : 1
        return { productId: p.id, name: p.name, variant: variant.label, eggless: false, qty, total: variant.price * qty }
      })
      const subtotal = items.reduce((sum, i) => sum + i.total, 0)
      const deliveryFee = subtotal >= 999 ? 0 : 79

      const roll = rand()
      const method: PaymentMethod = roll < 0.62 ? 'upi' : roll < 0.88 ? 'card' : 'wallet'
      const name = pick(people)
      const label = { upi: `UPI · ${name.split(' ')[0].toLowerCase()}@upi`, card: `Card ending ${1000 + Math.floor(rand() * 9000)}`, wallet: 'Paytm' }[method]

      // Early orders go out the same day, the rest the next. The kitchen is closed on Mondays.
      const sameDay = created.getHours() < 14 && day.getDay() !== 1
      const due = new Date(day)
      if (!sameDay) due.setDate(due.getDate() + 1)
      if (due.getDay() === 1) due.setDate(due.getDate() + 1)
      const slot = sameDay ? SLOTS[created.getHours() < 12 ? 2 : 3] : pick(SLOTS)
      const place = pick(places)
      const note = pick(notes)
      const address = `${1 + Math.floor(rand() * 90)}, ${pick(['Rose Court', 'Lake View', 'Palm Residency', '12th Main'])}`
      const refunded = rand() > 0.975

      if (created > now) continue
      orders.push({
        id: `CC-${key.slice(5).replace('-', '')}${String(n + 1).padStart(2, '0')}`,
        createdAt: created.toISOString(),
        customer: { name, phone: `98765000${10 + Math.floor(n % 90)}`, address, ...place },
        delivery: { date: dateKey(due), slot: slot.label, note },
        items,
        subtotal,
        deliveryFee,
        total: subtotal + deliveryFee,
        payment: { method, label, status: refunded ? 'refunded' : 'paid' },
        status: refunded ? 'cancelled' : statusFor(dateKey(due), slot.startHour, now),
        sample: true,
      })
    }
  }
  return orders
}
