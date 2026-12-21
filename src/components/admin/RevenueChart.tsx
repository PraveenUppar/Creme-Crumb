import { useState } from 'react'
import type { DayTotal } from '@/lib/analytics'
import { formatCompact, formatPrice } from '@/lib/format'
import { cn } from '@/lib/utils'

const short = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short' })
const long = new Intl.DateTimeFormat('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })
const weekday = new Intl.DateTimeFormat('en-IN', { weekday: 'short' })

/** Rounds the axis up to clean steps: 0 / 10K / 20K / 30K. */
function axis(max: number) {
  const rough = Math.max(max, 1) / 3
  const power = 10 ** Math.floor(Math.log10(rough))
  const step = [1, 2, 2.5, 5, 10].map((m) => m * power).find((s) => s >= rough) ?? rough
  const count = Math.max(1, Math.ceil(max / step))
  return { top: step * count, ticks: Array.from({ length: count + 1 }, (_, i) => i * step) }
}

/** Daily revenue columns. Hover, tap or use the arrow keys to read a day. */
export default function RevenueChart({ days }: { days: DayTotal[] }) {
  const [active, setActive] = useState<number | null>(null)
  const [asTable, setAsTable] = useState(false)
  const last = days.length - 1
  const { top, ticks } = axis(Math.max(...days.map((d) => d.value)))
  const labelEvery = days.length > 10 ? 7 : 1
  // The period can shrink while a later day is still active.
  const index = active === null ? null : Math.min(active, last)
  const current = index === null ? undefined : days[index]
  const at = index === null ? 0 : ((index + 0.5) / days.length) * 100

  const pointAt = (e: React.PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    const i = Math.floor(((e.clientX - box.left) / box.width) * days.length)
    setActive(Math.min(last, Math.max(0, i)))
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0
    if (!step) return
    e.preventDefault()
    setActive((a) => Math.min(last, Math.max(0, (a ?? last) + step)))
  }

  return (
    <div>
      <div className="mb-3 flex items-center justify-between text-sm">
        <h3 className="font-sans font-semibold tracking-normal">Revenue by day</h3>
        <button type="button" onClick={() => setAsTable((t) => !t)} className="-mr-2 h-11 rounded-full px-3 font-semibold text-primary hover:bg-rose-soft md:h-8">
          {asTable ? 'Show chart' : 'Show table'}
        </button>
      </div>

      {asTable ? (
        <div className="max-h-64 overflow-y-auto">
          <table className="tabular w-full text-sm">
            <thead className="sticky top-0 bg-card text-left text-muted-foreground">
              <tr>
                <th className="py-2 font-medium">Day</th>
                <th className="text-right font-medium">Orders</th>
                <th className="text-right font-medium">Revenue</th>
              </tr>
            </thead>
            <tbody>
              {[...days].reverse().map((d) => (
                <tr key={d.key} className="border-t border-border">
                  <td className="py-2">{long.format(d.date)}</td>
                  <td className="text-right">{d.orders}</td>
                  <td className="text-right">{formatPrice(d.value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="flex gap-3 pt-2">
          <div aria-hidden className="tabular relative h-52 w-11 shrink-0 text-right text-xs text-muted-foreground">
            {ticks.map((t) => (
              <span key={t} className="absolute right-0 translate-y-1/2" style={{ bottom: `${(t / top) * 100}%` }}>{formatCompact(t)}</span>
            ))}
          </div>
          <div className="min-w-0 flex-1">
            <div
              role="group"
              tabIndex={0}
              aria-label="Revenue by day. Use the left and right arrow keys to read each day."
              onPointerMove={pointAt}
              onPointerDown={pointAt}
              onPointerLeave={(e) => e.pointerType === 'mouse' && setActive(null)}
              onFocus={() => setActive((a) => a ?? last)}
              onBlur={() => setActive(null)}
              onKeyDown={onKeyDown}
              className="relative h-52 touch-pan-y rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-card"
            >
              {ticks.map((t) => <span key={t} className="absolute inset-x-0 h-px bg-border" style={{ bottom: `${(t / top) * 100}%` }} />)}
              <div className="absolute inset-0 flex items-end">
                {days.map((d, i) => (
                  <div key={d.key} className="flex h-full flex-1 items-end justify-center px-px">
                    <span
                      className={cn('w-full max-w-6 rounded-t-[4px] bg-chart-1 transition-[height,opacity] duration-500 ease-soft', index !== null && index !== i && 'opacity-45')}
                      style={{ height: `${(d.value / top) * 100}%` }}
                    />
                  </div>
                ))}
              </div>
              {current && (
                <div
                  aria-hidden
                  className="pointer-events-none absolute bottom-full z-10 mb-1 rounded-xl bg-cocoa px-3 py-2 text-xs whitespace-nowrap text-cream shadow-lg"
                  style={{ left: `${at}%`, transform: `translateX(-${at}%)` }}
                >
                  <p className="text-sm font-semibold">{formatPrice(current.value)}</p>
                  <p className="opacity-80">{long.format(current.date)}, {current.orders} {current.orders === 1 ? 'order' : 'orders'}</p>
                </div>
              )}
              <p aria-live="polite" className="sr-only">{current && `${long.format(current.date)}: ${formatPrice(current.value)}, ${current.orders} orders`}</p>
            </div>
            <div aria-hidden className="tabular mt-2 flex h-4 text-xs text-muted-foreground">
              {days.map((d, i) => (
                <span key={d.key} className="relative flex-1">
                  {(last - i) % labelEvery === 0 && (
                    <span className={cn('absolute whitespace-nowrap', i === last && labelEvery > 1 ? 'right-0' : 'left-1/2 -translate-x-1/2')}>
                      {labelEvery === 1 ? weekday.format(d.date) : short.format(d.date)}
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
