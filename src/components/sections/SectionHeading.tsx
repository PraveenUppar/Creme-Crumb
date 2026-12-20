import SplitText from '@/components/reactbits/SplitText'
import { cn } from '@/lib/utils'

type Props = { eyebrow: string; title: string; description?: string; align?: 'center' | 'left'; className?: string }

/** Shared section header: script eyebrow + Fraunces title. Keeps every section consistent. */
export default function SectionHeading({ eyebrow, title, description, align = 'center', className }: Props) {
  return (
    <div className={cn('max-w-xl', align === 'center' ? 'mx-auto text-center' : 'text-left', className)}>
      <p className="font-script text-3xl text-primary">{eyebrow}</p>
      <SplitText text={title} tag="h2" splitType="words" effect="rise" delay={40} duration={0.8} className="mt-1 text-[2.1rem] leading-[1.1] font-medium sm:text-5xl" textAlign={align} />
      {description && <p className="mt-4 text-base leading-relaxed text-muted-foreground">{description}</p>}
    </div>
  )
}
