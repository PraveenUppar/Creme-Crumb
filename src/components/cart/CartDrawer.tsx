import { AnimatePresence, motion } from 'motion/react'
import { MinusIcon, PlusIcon, ShoppingBagIcon, TruckIcon, XIcon } from 'lucide-react'
import { toast } from 'sonner'
import BakeImage from '@/components/BakeImage'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet'
import { scrollToId } from '@/hooks/useLenis'
import { formatPrice } from '@/lib/format'
import { FREE_DELIVERY_FROM, useCart, useCartSummary } from '@/store/cart'
import { useCheckout } from '@/store/checkout'

export default function CartDrawer() {
  const { isOpen, setOpen, close, setQty, remove } = useCart()
  const openCheckout = useCheckout((s) => s.open)
  const { lines, subtotal, delivery, total, count } = useCartSummary()
  const toFree = Math.max(0, FREE_DELIVERY_FROM - subtotal)
  const progress = Math.min(1, subtotal / FREE_DELIVERY_FROM)

  const browse = () => {
    close()
    setTimeout(() => scrollToId('shop'), 220)
  }

  const checkout = () => {
    close()
    openCheckout()
  }

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent side="right" showCloseButton={false} className="gap-0 border-none bg-cream p-0 data-[side=right]:w-full data-[side=right]:sm:max-w-md">
        <header className="flex items-center justify-between px-6 pt-6 pb-4">
          <div>
            <SheetTitle className="font-display text-2xl font-medium">Your box</SheetTitle>
            <SheetDescription className="tabular text-sm text-muted-foreground">
              {count === 0 ? 'Nothing here yet' : `${count} ${count === 1 ? 'treat' : 'treats'}`}
            </SheetDescription>
          </div>
          <button type="button" onClick={close} className="grid size-11 place-items-center rounded-full hover:bg-rose-soft" aria-label="Close cart">
            <XIcon className="size-5" />
          </button>
        </header>

        {count === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="grid size-28 place-items-center rounded-full bg-rose-soft">
              <ShoppingBagIcon className="size-10 text-primary" strokeWidth={1.4} />
            </div>
            <p className="mt-6 font-display text-2xl">Your box is empty</p>
            <p className="mt-2 text-sm text-muted-foreground">Fill it with something sweet. Our croissants won’t last long.</p>
            <Button onClick={browse} className="mt-8 h-12 rounded-full px-8">Browse the menu</Button>
          </div>
        ) : (
          <>
            {/* Free delivery meter */}
            <div className="mx-6 rounded-2xl bg-card p-4 ring-1 ring-border">
              <p className="flex items-center gap-2 text-sm">
                <TruckIcon className="size-4 text-primary" />
                {toFree > 0 ? (
                  <span>Add <b className="tabular">{formatPrice(toFree)}</b> more for free delivery</span>
                ) : (
                  <span className="font-semibold text-success">You’ve unlocked free delivery ✦</span>
                )}
              </p>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-cream-deep">
                <motion.div className="h-full rounded-full bg-primary" initial={false} animate={{ width: `${progress * 100}%` }} transition={{ type: 'spring', stiffness: 120, damping: 20 }} />
              </div>
            </div>

            <ul data-lenis-prevent className="mt-2 flex-1 overflow-y-auto px-6 py-2">
              <AnimatePresence initial={false}>
                {lines.map((l) => (
                  <motion.li
                    key={l.key}
                    layout
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0, x: 40 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="flex gap-4 border-b border-border py-4">
                      <BakeImage src={l.product.image} alt={l.product.name} sizes="80px" tint={l.product.tint} className="size-20 shrink-0 rounded-2xl" />
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <p className="truncate font-display text-base font-medium">{l.product.name}</p>
                          <button
                            type="button"
                            onClick={() => {
                              remove(l.key)
                              toast(`${l.product.name} removed`)
                            }}
                            className="-mt-1 -mr-1 grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-rose-soft hover:text-cocoa"
                            aria-label={`Remove ${l.product.name}`}
                          >
                            <XIcon className="size-4" />
                          </button>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {l.variant.label}
                          {l.eggless && ' · Eggless'}
                        </p>
                        <div className="mt-auto flex items-center justify-between pt-2">
                          <div className="flex items-center rounded-full bg-card ring-1 ring-border">
                            <button type="button" onClick={() => setQty(l.key, l.qty - 1)} className="grid size-9 place-items-center" aria-label="Decrease quantity">
                              <MinusIcon className="size-3.5" />
                            </button>
                            <span className="tabular w-5 text-center text-sm font-semibold">{l.qty}</span>
                            <button type="button" onClick={() => setQty(l.key, l.qty + 1)} disabled={l.atMax} className="grid size-9 place-items-center disabled:opacity-30" aria-label="Increase quantity">
                              <PlusIcon className="size-3.5" />
                            </button>
                          </div>
                          <p className="tabular font-semibold">{formatPrice(l.total)}</p>
                        </div>
                      </div>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>

            <footer className="space-y-2 border-t border-border bg-card px-6 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
              <Row label="Subtotal" value={formatPrice(subtotal)} />
              <Row label="Delivery" value={delivery === 0 ? 'Free' : formatPrice(delivery)} />
              <div className="flex items-baseline justify-between pt-2">
                <span className="font-display text-xl">Total</span>
                <span className="tabular font-display text-2xl font-medium">{formatPrice(total)}</span>
              </div>
              <Button
                onClick={checkout}
                className="mt-3 h-13 w-full rounded-full text-[0.95rem] shadow-[0_10px_30px_-12px_var(--raspberry)]"
              >
                Checkout · <span className="tabular">{formatPrice(total)}</span>
              </Button>
              <p className="text-center text-[11px] text-muted-foreground">Taxes included</p>
            </footer>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="tabular font-medium">{value}</span>
    </div>
  )
}
