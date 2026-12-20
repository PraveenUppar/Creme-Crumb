import { cn } from '@/lib/utils'

/** Typographic wordmark: Fraunces + a script ampersand in raspberry. */
export default function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-baseline font-display text-[1.35rem] font-medium leading-none tracking-tight text-cocoa', className)}>
      Crème
      <span className="mx-1 translate-y-[0.08em] font-script text-[1.35em] font-normal text-primary">&amp;</span>
      Crumb
    </span>
  )
}
