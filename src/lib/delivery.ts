import { brand } from './brand'

export type Slot = { id: string; label: string; startHour: number }
export type DeliveryDay = { key: string; weekday: string; day: string; month: string; closed: boolean; slots: Slot[] }

export const SLOTS: Slot[] = [
  { id: '9-12', label: '9am – 12pm', startHour: 9 },
  { id: '12-15', label: '12 – 3pm', startHour: 12 },
  { id: '15-18', label: '3 – 6pm', startHour: 15 },
  { id: '18-21', label: '6 – 9pm', startHour: 18 },
]
const SAME_DAY_LEAD_HOURS = 3
const NEXT_MORNING_CUTOFF = 18
const CUSTOM_LEAD_DAYS = 2
const DAYS_SHOWN = 7

const pad = (n: number) => String(n).padStart(2, '0')
/** Local calendar date, not UTC: early mornings in India would otherwise shift a day. */
export const dateKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
const part = (d: Date, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(brand.locale, o).format(d)

/** Upcoming days with the slots still open. Closed Mondays; custom cakes need two days. */
export function getDeliveryDays(hasCustom: boolean, now = new Date()): DeliveryDay[] {
  return Array.from({ length: DAYS_SHOWN }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i)
    const closed = d.getDay() === 1
    const slots = SLOTS.filter((s) => {
      if (closed || (hasCustom && i < CUSTOM_LEAD_DAYS)) return false
      if (i === 0) return s.startHour >= now.getHours() + now.getMinutes() / 60 + SAME_DAY_LEAD_HOURS
      if (i === 1 && now.getHours() >= NEXT_MORNING_CUTOFF) return s.startHour >= 12
      return true
    })
    return {
      key: dateKey(d),
      weekday: i === 0 ? 'Today' : i === 1 ? 'Tmrw' : part(d, { weekday: 'short' }),
      day: part(d, { day: 'numeric' }),
      month: part(d, { month: 'short' }),
      closed,
      slots,
    }
  })
}

/** "2026-12-24" → "Thursday 24 December" */
export function formatDeliveryDate(key: string) {
  const [y, m, d] = key.split('-').map(Number)
  return part(new Date(y, m - 1, d), { weekday: 'long', day: 'numeric', month: 'long' })
}
