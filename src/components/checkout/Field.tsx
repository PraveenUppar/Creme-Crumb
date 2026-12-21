import { cn } from '@/lib/utils'

type Props = Omit<React.ComponentProps<'input'>, 'id' | 'onChange'> & {
  id: string
  label: string
  error?: string
  onValueChange: (value: string) => void
}

/** Labelled input with inline error. 16px text stops iOS zooming in on focus. */
export default function Field({ id, label, error, onValueChange, className, ...props }: Props) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">{label}</label>
      <input
        id={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(e) => onValueChange(e.target.value)}
        className={cn(
          'h-12 w-full rounded-2xl bg-card px-4 text-base ring-1 ring-input transition-shadow outline-none ring-inset placeholder:text-muted-foreground/60 focus:ring-2 focus:ring-ring',
          error && 'ring-destructive',
        )}
        {...props}
      />
      {error && <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-destructive">{error}</p>}
    </div>
  )
}
