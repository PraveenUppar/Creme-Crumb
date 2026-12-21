import { useEffect, useState } from 'react'
import { MinusIcon, PlusIcon, StarIcon } from 'lucide-react'
import { toast } from 'sonner'
import BakeImage from '@/components/BakeImage'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet'
import { tagLabels } from '@/data/products'
import { formatPrice } from '@/lib/format'
import { cn } from '@/lib/utils'
import { EGGLESS_SURCHARGE, roomFor, useCart, useCartSummary } from '@/store/cart'
import { LOW_STOCK, useShopProducts } from '@/store/catalogue'
import { useShopFilter } from '@/store/shopFilter'

/** Product details: bottom sheet on mobile, side panel on desktop. */
export default function QuickView() {
  const { quickViewId, closeQuickView } = useShopFilter()
  const products = useShopProducts()
  const { lines } = useCartSummary()
  const product = products.find((p) => p.id === quickViewId)
  const add = useCart((s) => s.add)
  const openCart = useCart((s) => s.open)

  const [variantId, setVariantId] = useState('')
  const [eggless, setEggless] = useState(false)
  const [qty, setQty] = useState(1)
  const [isDesktop, setIsDesktop] = useState(() => window.matchMedia('(min-width: 768px)').matches)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const on = () => setIsDesktop(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  useEffect(() => {
    if (product) {
      setVariantId(product.variants[0].id)
      setEggless(false)
      setQty(1)
    }
    // Only when a different product opens: live stock changes must not reset the choices.
  }, [quickViewId])

  const variant = product?.variants.find((v) => v.id === variantId) ?? product?.variants[0]
  const canEggless = product?.tags.includes('eggless-option')
  const unit = (variant?.price ?? 0) + (eggless ? EGGLESS_SURCHARGE : 0)

  const room = product ? roomFor(product.id, lines, products) : 0
  const amount = Math.min(qty, Math.max(room, 1))

  const addToCart = () => {
    if (!product || !variant) return
    const added = add(product.id, variant.id, eggless, amount)
    if (!added) return
    closeQuickView()
    toast.success(`${product.name} added`, {
      description: `${added} × ${variant.label}${eggless ? ' · eggless' : ''}`,
      action: { label: 'View cart', onClick: openCart },
    })
  }

  return (
    <Sheet open={!!product} onOpenChange={(o) => !o && closeQuickView()}>
      <SheetContent
        side={isDesktop ? 'right' : 'bottom'}
        className={cn(
          'gap-0 border-none bg-cream p-0',
          isDesktop ? 'data-[side=right]:w-full data-[side=right]:sm:max-w-md' : 'max-h-[92dvh] rounded-t-[2rem]',
        )}
      >
        {product && variant && (
          <>
            <div data-lenis-prevent className="flex-1 overflow-y-auto">
              {!isDesktop && <div className="mx-auto mt-3 h-1.5 w-12 rounded-full bg-cocoa/15" />}
              <div className="p-4 pb-0">
                <BakeImage src={product.image} alt={product.name} sizes="(min-width: 768px) 448px, 100vw" tint={product.tint} className="aspect-[4/3] rounded-[1.5rem] md:aspect-[4/5]" />
              </div>
              <div className="space-y-5 p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    {product.reviews > 0 && <span className="inline-flex items-center gap-1 text-muted-foreground">
                      <StarIcon className="size-3.5 fill-gold text-gold" />
                      <span className="tabular font-semibold text-cocoa">{product.rating.toFixed(1)}</span>({product.reviews} reviews)
                    </span>}
                    {product.tags.map((t) => (
                      <span key={t} className="rounded-full bg-rose-soft px-2 py-0.5 font-semibold text-cocoa">{tagLabels[t]}</span>
                    ))}
                  </div>
                  <SheetTitle className="mt-2 font-display text-3xl leading-tight font-medium">{product.name}</SheetTitle>
                  <SheetDescription className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">{product.description}</SheetDescription>
                  {product.stock > 0 && product.stock <= LOW_STOCK && <p className="tabular mt-2 text-sm font-semibold text-primary">Only {product.stock} left</p>}
                </div>

                <fieldset>
                  <legend className="mb-2 text-xs font-bold tracking-wider text-muted-foreground uppercase">Size</legend>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setVariantId(v.id)}
                        className={cn(
                          'rounded-2xl px-4 py-2.5 text-left text-sm ring-1 transition-all',
                          v.id === variant.id ? 'bg-primary text-primary-foreground ring-primary' : 'bg-card ring-border hover:ring-cocoa/30',
                        )}
                      >
                        <span className="block font-semibold">{v.label}</span>
                        <span className="tabular text-xs opacity-80">{formatPrice(v.price)}</span>
                      </button>
                    ))}
                  </div>
                </fieldset>

                {canEggless && (
                  <label className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl bg-card p-4 ring-1 ring-border">
                    <span>
                      <span className="block text-sm font-semibold">Make it eggless</span>
                      <span className="tabular text-xs text-muted-foreground">+ {formatPrice(EGGLESS_SURCHARGE)} · same taste, promise</span>
                    </span>
                    <input type="checkbox" checked={eggless} onChange={(e) => setEggless(e.target.checked)} className="peer sr-only" />
                    <span className="relative h-7 w-12 shrink-0 rounded-full bg-cocoa/15 transition-colors peer-checked:bg-success peer-focus-visible:ring-2 peer-focus-visible:ring-ring after:absolute after:top-1 after:left-1 after:size-5 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:after:translate-x-5" />
                  </label>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3 border-t border-border bg-cream p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <div className="flex items-center rounded-full ring-1 ring-border">
                <button type="button" onClick={() => setQty((q) => Math.max(1, Math.min(q, amount) - 1))} className="grid size-11 place-items-center" aria-label="Decrease quantity">
                  <MinusIcon className="size-4" />
                </button>
                <span className="tabular w-6 text-center font-semibold">{amount}</span>
                <button type="button" onClick={() => setQty((q) => Math.min(20, room, q + 1))} className="grid size-11 place-items-center" aria-label="Increase quantity">
                  <PlusIcon className="size-4" />
                </button>
              </div>
              <Button onClick={addToCart} disabled={room <= 0} className="h-12 flex-1 rounded-full text-[0.95rem]">
                {product.stock === 0 ? 'Sold out today' : room <= 0 ? 'All in your box' : <>Add · <span className="tabular">{formatPrice(unit * amount)}</span></>}
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
