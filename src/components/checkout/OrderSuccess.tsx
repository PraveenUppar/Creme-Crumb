import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import BakeImage from '@/components/BakeImage'
import SplitText from '@/components/reactbits/SplitText'
import { Button } from '@/components/ui/button'
import { SheetTitle } from '@/components/ui/sheet'
import { formatDeliveryDate } from '@/lib/delivery'
import { formatPrice } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { Order } from '@/store/orders'

const petalColours = ['bg-raspberry', 'bg-rose', 'bg-pistachio', 'bg-gold']

function Petals() {
  const [petals] = useState(() =>
    Array.from({ length: 28 }, (_, i) => ({
      left: Math.random() * 100,
      drift: (Math.random() - 0.5) * 140,
      delay: Math.random() * 0.9,
      duration: 2.6 + Math.random() * 1.8,
      spin: 180 + Math.random() * 360,
      colour: petalColours[i % petalColours.length],
    })),
  )
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      {petals.map((p, i) => (
        <motion.span
          key={i}
          className={cn('absolute -top-4 h-3 w-2 rounded-[100%_0]', p.colour)}
          style={{ left: `${p.left}%` }}
          initial={{ y: 0, x: 0, rotate: 0, opacity: 1 }}
          animate={{ y: '100dvh', x: p.drift, rotate: p.spin, opacity: [1, 1, 0] }}
          transition={{ duration: p.duration, delay: p.delay, ease: 'easeIn' }}
        />
      ))}
    </div>
  )
}

export default function OrderSuccess({ order, onDone }: { order: Order; onDone: () => void }) {
  const reduceMotion = useReducedMotion()

  return (
    <>
      {!reduceMotion && <Petals />}
      <div data-lenis-prevent className="flex-1 overflow-y-auto px-6 pt-10 pb-6">
        <motion.div initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 160, damping: 16 }}>
          <BakeImage src="/images/order-success.webp" alt="Cake box tied with a raspberry ribbon" sizes="208px" className="mx-auto aspect-square w-52 rounded-[2.5rem]" priority />
        </motion.div>
        <div className="mt-6 text-center">
          <SheetTitle className="sr-only">Order confirmed</SheetTitle>
          <p className="font-script text-3xl text-primary">thank you</p>
          <SplitText text="Your order is in" tag="h2" splitType="words" effect="rise" trigger="load" delay={40} duration={0.8} textAlign="center" className="text-4xl font-medium" />
          <p className="mt-3 text-muted-foreground">
            Arriving {formatDeliveryDate(order.delivery.date)}, <span className="tabular whitespace-nowrap">{order.delivery.slot}</span>
          </p>
        </div>

        <div className="mt-8 rounded-3xl bg-card p-5 ring-1 ring-border">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Order number</span>
            <span className="tabular font-semibold">{order.id}</span>
          </div>
          <ul className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
            {order.items.map((i) => (
              <li key={`${i.productId}-${i.variant}-${i.eggless}`} className="flex justify-between gap-4">
                <span>
                  <span className="tabular">{i.qty}</span> × {i.name}
                  <span className="block text-xs text-muted-foreground">{i.variant}{i.eggless && ', eggless'}</span>
                </span>
                <span className="tabular">{formatPrice(i.total)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-baseline justify-between border-t border-border pt-4">
            <span className="text-sm text-muted-foreground">{order.payment.label}</span>
            <span className="tabular font-display text-2xl">{formatPrice(order.total)}</span>
          </div>
        </div>
      </div>
      <div className="border-t border-border bg-card px-6 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        <Button onClick={onDone} className="h-13 w-full rounded-full text-[0.95rem]">Back to the shop</Button>
      </div>
    </>
  )
}
