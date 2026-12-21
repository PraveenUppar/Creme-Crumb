import { SearchIcon } from 'lucide-react'
import type { Range } from '@/lib/analytics'
import { cn } from '@/lib/utils'
import { useAdminUi } from '@/store/adminUi'

/** Small shared pieces that keep the dashboard screens consistent. */

export function PageHeader({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-3xl font-medium md:text-4xl">{title}</h1>
      {children}
    </div>
  )
}

export function Panel({ title, action, className, children }: { title?: string; action?: React.ReactNode; className?: string; children: React.ReactNode }) {
  return (
    <section className={cn('min-w-0 rounded-3xl bg-card p-5 ring-1 ring-border md:p-6', className)}>
      {title && (
        <div className="mb-4 flex min-h-8 items-center justify-between gap-3">
          <h2 className="text-xl font-medium">{title}</h2>
          {action}
        </div>
      )}
      {children}
    </section>
  )
}

type Option<T> = { id: T; label: string; count?: number }

/** Row of filter chips; scrolls sideways on phones. */
export function Chips<T extends string>({ label, options, value, onChange }: { label: string; options: Option<T>[]; value: T; onChange: (v: T) => void }) {
  return (
    <div role="group" aria-label={label} className="-mx-4 flex min-w-0 gap-2 overflow-x-auto px-4 py-0.5 [scrollbar-width:none] md:mx-0 md:px-0.5">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={o.id === value}
          onClick={() => onChange(o.id)}
          className={cn(
            'h-11 shrink-0 rounded-full px-4 text-sm font-semibold transition-colors md:h-9',
            o.id === value ? 'bg-cocoa text-cream' : 'bg-card ring-1 ring-border ring-inset hover:bg-rose-soft',
          )}
        >
          {o.label}
          {o.count !== undefined && <span className="tabular ml-1.5 font-medium opacity-70">{o.count}</span>}
        </button>
      ))}
    </div>
  )
}

export function RangeToggle() {
  const { range, setRange } = useAdminUi()
  return (
    <Chips
      label="Period"
      options={[{ id: '7', label: 'Last 7 days' }, { id: '30', label: 'Last 30 days' }]}
      value={String(range)}
      onChange={(v) => setRange(Number(v) as Range)}
    />
  )
}

export function SearchBox({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <label className="relative block w-full md:w-72">
      <span className="sr-only">{placeholder}</span>
      <SearchIcon className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-11 w-full rounded-full bg-card pr-4 pl-11 text-base ring-1 ring-input outline-none ring-inset placeholder:text-muted-foreground/70 focus:ring-2 focus:ring-ring md:text-sm"
      />
    </label>
  )
}

export function Empty({ children }: { children: React.ReactNode }) {
  return <p className="py-12 text-center text-muted-foreground">{children}</p>
}
