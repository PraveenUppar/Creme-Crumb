import { ArrowRightIcon, StarIcon } from 'lucide-react'
import { motion } from 'motion/react'
import Aurora from '@/components/reactbits/Aurora'
import CircularText from '@/components/reactbits/CircularText'
import CountUp from '@/components/reactbits/CountUp'
import Magnet from '@/components/reactbits/Magnet'
import ShinyText from '@/components/reactbits/ShinyText'
import SplitText from '@/components/reactbits/SplitText'
import BakeImage from '@/components/BakeImage'
import { Button } from '@/components/ui/button'
import { scrollToId } from '@/hooks/useLenis'
import { useInViewport } from '@/hooks/useInView'

const ease = [0.22, 1, 0.36, 1] as const

export default function Hero() {
  const [ref, inView] = useInViewport<HTMLElement>('100px')

  return (
    <section ref={ref} id="top" className="relative isolate overflow-hidden pt-24 pb-14 md:pt-32 md:pb-24">
      {/* Soft strawberry-cream aurora, paused when off screen */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[75%] opacity-60">
        <Aurora
          colorStops={['#E8C4BE', '#F5E1DD', '#B7C9A0']}
          amplitude={0.9}
          blend={0.6}
          speed={0.4}
          lightMode
          mouseInteraction={false}
          paused={!inView}
          dpr={1}
        />
      </div>
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-b from-transparent to-cream" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-[1.05fr_1fr] md:gap-10">
        <div className="text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-rose bg-card/70 px-3.5 py-1.5 text-xs font-semibold tracking-wide backdrop-blur"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/60" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            <ShinyText text="Fresh out of the oven · every morning" color="#7a6259" shineColor="#b8475a" speed={3} />
          </motion.div>

          <h1 className="mt-6 text-[2.85rem] leading-[1.02] font-medium sm:text-6xl lg:text-7xl">
            <SplitText text="Baked slowly." tag="span" splitType="chars" effect="rise" trigger="load" delay={22} duration={0.8} className="block" />
            <span className="block">
              <SplitText text="Loved" tag="span" splitType="chars" effect="rise" trigger="load" delay={22} duration={0.8} />{' '}
              <span className="font-script text-[1.15em] font-normal text-primary">
                <SplitText text="instantly." tag="span" splitType="chars" effect="blur" trigger="load" delay={30} duration={0.9} />
              </span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease }}
            className="mx-auto mt-5 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg md:mx-0"
          >
            Celebration cakes, laminated pastries and little luxuries from our Bengaluru kitchen. Real butter, seasonal fruit, no shortcuts.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65, ease }}
            className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center md:justify-start"
          >
            <Magnet padding={40} magnetStrength={4} wrapperClassName="sm:w-auto">
              <Button size="lg" onClick={() => scrollToId('shop')} className="h-13 w-full rounded-full px-7 text-[0.95rem] shadow-[0_10px_30px_-10px_var(--raspberry)] sm:w-auto">
                Order a cake <ArrowRightIcon className="size-4" />
              </Button>
            </Magnet>
            <Button size="lg" variant="outline" onClick={() => scrollToId('categories')} className="h-13 rounded-full border-cocoa/15 bg-card/60 px-7 text-[0.95rem] backdrop-blur">
              Explore collections
            </Button>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.85 }}
            className="mx-auto mt-10 grid max-w-sm grid-cols-3 divide-x divide-border md:mx-0"
          >
            <Stat label="Rating">
              <span className="inline-flex items-center gap-1">
                <CountUp to={4.9} decimals={1} duration={1.6} trigger="load" />
                <StarIcon className="size-4 fill-gold text-gold" />
              </span>
            </Stat>
            <Stat label="Happy homes">
              <CountUp to={12} duration={1.6} trigger="load" suffix="k+" />
            </Stat>
            <Stat label="Daily bakes">
              <CountUp to={48} duration={1.6} trigger="load" />
            </Stat>
          </motion.dl>
        </div>

        {/* Hero visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.2, ease }}
          className="relative mx-auto w-full max-w-sm md:max-w-md"
        >
          <BakeImage
            src="/images/hero/hero-mobile.webp"
            alt="Two-tier rose buttercream cake with fresh raspberries and gold leaf"
            tint="from-rose to-rose-soft"
            priority
            sizes="(min-width: 768px) 448px, 384px"
            className="aspect-[4/5] rounded-[2.5rem] shadow-[0_40px_80px_-40px_rgba(59,42,36,0.45)] ring-1 ring-white/60"
          />
          <div className="absolute -bottom-8 -left-4 rounded-full bg-cream p-1.5 shadow-lg sm:-left-8">
            <CircularText
              text="FRESHLY BAKED ✦ MADE WITH LOVE ✦ "
              size={112}
              fontSize={10}
              fontWeight={700}
              letterSpacing={2}
              spinDuration={18}
              onHover="speedUp"
              color="#3b2a24"
            >
              <span className="font-script text-3xl text-primary">C&amp;C</span>
            </CircularText>
          </div>
          <div className="absolute top-6 -right-3 rounded-2xl bg-card/90 px-4 py-3 shadow-lg backdrop-blur sm:-right-6">
            <p className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">Same-day</p>
            <p className="font-display text-lg leading-tight">Delivery in 3 hrs</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function Stat({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="px-3 text-center first:pl-0 last:pr-0 md:text-left md:first:pl-0">
      <dd className="tabular font-display text-2xl font-medium text-cocoa">{children}</dd>
      <dt className="mt-0.5 text-xs text-muted-foreground">{label}</dt>
    </div>
  )
}
