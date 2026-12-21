import { LeafIcon, TimerIcon, WheatIcon } from 'lucide-react'
import AnimatedContent from '@/components/reactbits/AnimatedContent'
import BlurText from '@/components/reactbits/BlurText'
import BakeImage from '@/components/BakeImage'

const promises = [
  { icon: WheatIcon, title: 'Real ingredients', text: 'French butter, Belgian chocolate, Madagascan vanilla. Never premixes.' },
  { icon: TimerIcon, title: 'Slow by design', text: 'Our croissant dough rests 72 hours. Patience is the secret ingredient.' },
  { icon: LeafIcon, title: 'Seasonal fruit', text: 'Strawberries from Mahabaleshwar, Alphonsos from Ratnagiri, picked in season.' },
]

export default function Story() {
  return (
    <section id="story" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
        <AnimatedContent distance={50} className="relative">
          <BakeImage src="/images/about/baker-hands.webp" alt="Baker piping rose buttercream" sizes="(min-width: 768px) 512px, 100vw" tint="from-rose to-gold/40" className="aspect-[4/5] rounded-[2.5rem]" />
          <BakeImage
            src="/images/about/ingredients.webp"
            alt="Butter, vanilla, berries and pistachios"
            sizes="(min-width: 768px) 240px, 45vw"
            tint="from-pistachio to-cream-deep"
            className="absolute -right-2 -bottom-8 aspect-square w-[45%] rounded-[1.75rem] ring-8 ring-cream sm:-right-6"
          />
        </AnimatedContent>

        <div className="pt-6 md:pt-0">
          <p className="font-script text-3xl text-primary">our story</p>
          <BlurText
            text="A tiny kitchen, a big oven, and a stubborn love for doing things the slow way."
            animateBy="words"
            delay={60}
            className="mt-2 font-display text-[1.9rem] leading-[1.15] font-medium text-cocoa sm:text-4xl"
          />
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Crème &amp; Crumb began in 2019 as weekend bakes for friends in Indiranagar. Today we’re a team of twelve, but every cake is
            still piped by hand, and every croissant still gets its three days of rest.
          </p>

          <AnimatedContent stagger={0.1} distance={24} className="mt-8 space-y-4">
            {promises.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-4 rounded-2xl bg-card p-4 ring-1 ring-border">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-rose-soft text-primary">
                  <Icon className="size-5" strokeWidth={1.6} />
                </span>
                <div>
                  <p className="font-display text-lg leading-tight">{title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </div>
            ))}
          </AnimatedContent>
        </div>
      </div>
    </section>
  )
}
