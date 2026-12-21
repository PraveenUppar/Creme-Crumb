import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import SectionHeading from '@/components/sections/SectionHeading'
import ProductCard from '@/components/shop/ProductCard'
import { categories } from '@/data/products'
import { cn } from '@/lib/utils'
import { useShopProducts } from '@/store/catalogue'
import { useShopFilter } from '@/store/shopFilter'

const filters = [{ id: 'all' as const, name: 'All' }, ...categories]

export default function Shop() {
  const products = useShopProducts()
  const { category, setCategory } = useShopFilter()
  const list = category === 'all' ? products : products.filter((p) => p.category === category)

  return (
    <section id="shop" className="bg-card py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="the menu"
          title="Baked fresh, every single morning"
          description="Order by 6pm for next-morning delivery, or within 3 hours for same-day bakes."
        />

        {/* Filter chips: sticky under the navbar on mobile */}
        <div className="sticky top-16 z-20 -mx-5 mt-10 bg-card/90 px-5 py-3 backdrop-blur-md md:static md:mx-0 md:bg-transparent md:px-0 md:backdrop-blur-none">
          <LayoutGroup>
            <div className="flex gap-2 overflow-x-auto [scrollbar-width:none] md:justify-center">
              {filters.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setCategory(f.id)}
                  className={cn(
                    'relative shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors',
                    category === f.id ? 'text-primary-foreground' : 'text-cocoa/70 hover:text-cocoa',
                  )}
                >
                  {category === f.id && (
                    <motion.span layoutId="chip" className="absolute inset-0 rounded-full bg-primary" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
                  )}
                  {category !== f.id && <span className="absolute inset-0 rounded-full ring-1 ring-border ring-inset" />}
                  <span className="relative">{f.name}</span>
                </button>
              ))}
            </div>
          </LayoutGroup>
        </div>

        <motion.div layout className="mt-8 grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: Math.min(i, 8) * 0.04, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProductCard product={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
