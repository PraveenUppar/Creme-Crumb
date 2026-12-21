import { ArrowUpRightIcon } from 'lucide-react'
import AnimatedContent from '@/components/reactbits/AnimatedContent'
import BakeImage from '@/components/BakeImage'
import SectionHeading from '@/components/sections/SectionHeading'
import { categories, type CategoryId } from '@/data/products'
import { scrollToId } from '@/hooks/useLenis'
import { useShopProducts } from '@/store/catalogue'
import { useShopFilter } from '@/store/shopFilter'

export default function Categories() {
  const products = useShopProducts()
  const setCategory = useShopFilter((s) => s.setCategory)

  const pick = (id: CategoryId) => {
    setCategory(id)
    scrollToId('shop')
  }

  return (
    <section id="categories" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <SectionHeading eyebrow="our collections" title="Something for every sweet moment" />

      {/* Mobile: swipeable row · Desktop: 4-up grid */}
      <AnimatedContent distance={40} stagger={0.08} className="-mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
        {categories.map((c) => {
          const count = products.filter((p) => p.category === c.id).length
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => pick(c.id)}
              className="group relative w-[72%] shrink-0 snap-start text-left sm:w-[45%] md:w-auto"
            >
              <BakeImage
                src={c.image}
                alt={c.name}
                sizes="(min-width: 768px) 270px, 72vw"
                tint={c.tint}
                className="aspect-[4/5] rounded-[2rem]"
                imgClassName="group-hover:scale-105"
              />
              <div className="absolute inset-x-3 bottom-3 flex items-end justify-between rounded-[1.4rem] bg-cream/85 p-4 backdrop-blur-md">
                <div>
                  <p className="font-display text-xl leading-tight">{c.name}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{c.blurb} · {count}</p>
                </div>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-500 ease-soft group-hover:rotate-45">
                  <ArrowUpRightIcon className="size-4" />
                </span>
              </div>
            </button>
          )
        })}
      </AnimatedContent>
    </section>
  )
}
