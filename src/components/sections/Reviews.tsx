import { QuoteIcon, StarIcon } from 'lucide-react'
import AnimatedContent from '@/components/reactbits/AnimatedContent'
import SpotlightCard from '@/components/reactbits/SpotlightCard'
import SectionHeading from '@/components/sections/SectionHeading'
import { reviews } from '@/data/reviews'

export default function Reviews() {
  return (
    <section id="reviews" className="bg-rose-soft/60 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="kind words" title="Loved in 12,000+ homes" />

        <AnimatedContent
          stagger={0.08}
          distance={30}
          className="-mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:[&>*:nth-child(n+4)]:hidden"
        >
          {reviews.map((r) => (
            <SpotlightCard
              key={r.name}
              theme="light"
              spotlightColor="rgba(184, 71, 90, 0.18)"
              className="flex w-[82%] shrink-0 snap-start flex-col rounded-[1.75rem]! p-6 sm:w-[46%] md:w-auto"
            >
              <QuoteIcon className="size-7 text-rose" />
              <div className="mt-3 flex gap-0.5">
                {Array.from({ length: 5 }, (_, i) => (
                  <StarIcon key={i} className={i < r.rating ? 'size-4 fill-gold text-gold' : 'size-4 text-border'} />
                ))}
              </div>
              <p className="mt-3 flex-1 font-display text-lg leading-snug text-cocoa">“{r.text}”</p>
              <div className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                <span className="grid size-10 place-items-center rounded-full bg-rose font-display text-cocoa">{r.name[0]}</span>
                <div className="text-sm">
                  <p className="font-semibold text-cocoa">{r.name}</p>
                  <p className="text-xs text-muted-foreground">{r.place} · {r.product}</p>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </AnimatedContent>
      </div>
    </section>
  )
}
