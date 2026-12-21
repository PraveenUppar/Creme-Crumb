import { motion } from 'motion/react'
import type { Errors } from '@/lib/checkoutValidation'
import type { DeliveryDay } from '@/lib/delivery'
import { cn } from '@/lib/utils'

export type DeliveryChoice = { date: string; slotId: string; note: string }
type Props = { days: DeliveryDay[]; value: DeliveryChoice; errors: Errors; hasCustom: boolean; onChange: (patch: Partial<DeliveryChoice>) => void }

export default function DeliveryStep({ days, value, errors, hasCustom, onChange }: Props) {
  const day = days.find((d) => d.key === value.date)

  return (
    <div className="space-y-7">
      <fieldset className="min-w-0">
        <legend className="mb-3 text-sm font-semibold">Choose a day</legend>
        <div className="-mx-6 flex gap-2 overflow-x-auto px-6 py-1 [scrollbar-width:none]">
          {days.map((d) => {
            const active = d.key === value.date
            const disabled = d.slots.length === 0
            return (
              <button
                key={d.key}
                type="button"
                disabled={disabled}
                aria-pressed={active}
                onClick={() => onChange({ date: d.key, slotId: '' })}
                className={cn(
                  'relative w-[4.25rem] shrink-0 rounded-2xl py-3 text-center transition-colors',
                  active ? 'text-primary-foreground' : 'bg-card ring-1 ring-border ring-inset',
                  disabled && 'cursor-not-allowed opacity-45',
                )}
              >
                {active && <motion.span layoutId="delivery-day" className="absolute inset-0 rounded-2xl bg-primary" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                <span className="relative block text-xs font-semibold">{d.weekday}</span>
                <span className="tabular relative block font-display text-2xl leading-tight">{d.day}</span>
                <span className="relative block text-xs">{d.closed ? 'Closed' : disabled ? 'Too soon' : d.month}</span>
              </button>
            )
          })}
        </div>
        {hasCustom && <p className="mt-3 text-sm text-muted-foreground">Custom cakes need two days to make.</p>}
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-sm font-semibold">Choose a time</legend>
        <div className="grid grid-cols-2 gap-2">
          {day?.slots.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={s.id === value.slotId}
              onClick={() => onChange({ slotId: s.id })}
              className={cn(
                'tabular h-12 rounded-2xl text-sm font-semibold ring-1 transition-colors ring-inset',
                s.id === value.slotId ? 'bg-primary text-primary-foreground ring-primary' : 'bg-card ring-border hover:ring-cocoa/30',
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
        {errors.slot && <p role="alert" className="mt-2 text-xs font-medium text-destructive">{errors.slot}</p>}
      </fieldset>

      <div>
        <label htmlFor="note" className="mb-1.5 block text-sm font-semibold">
          Message for the card <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <textarea
          id="note"
          rows={3}
          maxLength={120}
          value={value.note}
          onChange={(e) => onChange({ note: e.target.value })}
          placeholder="Happy birthday, Meera!"
          className="w-full resize-none rounded-2xl bg-card p-4 text-base ring-1 ring-input outline-none ring-inset placeholder:text-muted-foreground/60 focus:ring-2 focus:ring-ring"
        />
        <p className="tabular mt-1 text-right text-xs text-muted-foreground">{value.note.length}/120</p>
      </div>
    </div>
  )
}
