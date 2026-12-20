import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { brand } from '@/lib/brand'
import { formatPrice } from '@/lib/format'

const swatches = [
  { name: 'Cream', token: 'bg-cream', hex: '#FBF6F0', ring: true },
  { name: 'Cocoa', token: 'bg-cocoa', hex: '#3B2A24' },
  { name: 'Raspberry', token: 'bg-raspberry', hex: '#B8475A' },
  { name: 'Rose', token: 'bg-rose', hex: '#E8C4BE' },
  { name: 'Pistachio', token: 'bg-pistachio', hex: '#B7C9A0' },
  { name: 'Gold', token: 'bg-gold', hex: '#C9A26B' },
]

/**
 * Temporary foundation preview: shows the brand fonts and palette.
 * Gets replaced section by section (Hero, Featured, Categories, …).
 */
export default function StorePage() {
  return (
    <main className="mx-auto min-h-dvh max-w-md px-5 py-12 sm:max-w-2xl">
      <header className="space-y-4 text-center">
        <p className="font-script text-3xl text-primary">freshly baked</p>
        <h1 className="text-5xl font-medium leading-[1.05] sm:text-6xl">{brand.name}</h1>
        <p className="text-lg text-muted-foreground">{brand.tagline}</p>
        <div className="flex justify-center gap-3 pt-2">
          <Button size="lg" className="rounded-full px-6">Shop cakes</Button>
          <Button size="lg" variant="outline" className="rounded-full px-6">Custom order</Button>
        </div>
      </header>

      <section className="mt-14 space-y-4">
        <h2 className="text-2xl">Palette · Strawberry Cream</h2>
        <div className="grid grid-cols-3 gap-3">
          {swatches.map((s) => (
            <div key={s.name} className="space-y-2">
              <div className={`${s.token} aspect-square rounded-2xl ${s.ring ? 'ring-1 ring-border' : ''}`} />
              <p className="text-sm font-semibold">{s.name}</p>
              <p className="tabular text-xs text-muted-foreground">{s.hex}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14 space-y-5">
        <h2 className="text-2xl">Typography</h2>
        <div className="rounded-3xl bg-card p-6 shadow-sm ring-1 ring-border">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Display · Fraunces</p>
          <p className="font-display text-3xl">Raspberry Rose Velvet</p>
          <p className="mt-5 text-xs uppercase tracking-[0.2em] text-muted-foreground">Script · Pinyon Script</p>
          <p className="font-script text-3xl text-primary">made with love</p>
          <p className="mt-5 text-xs uppercase tracking-[0.2em] text-muted-foreground">Body · Manrope</p>
          <p>Layers of vanilla bean sponge, raspberry compote and whipped mascarpone cream.</p>
          <p className="tabular mt-3 text-xl font-bold text-primary">{formatPrice(1499)}</p>
        </div>
      </section>

      <p className="mt-14 text-center text-sm text-muted-foreground">
        <Link to="/admin" className="underline underline-offset-4">Admin preview</Link>
      </p>
    </main>
  )
}
