import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import Logo from '@/components/brand/Logo'
import { navLinks } from '@/data/nav'
import { scrollToId } from '@/hooks/useLenis'
import { brand } from '@/lib/brand'

export default function Footer() {
  return (
    <footer id="visit" className="bg-cocoa text-cream">
      <div className="mx-auto max-w-6xl px-5 pt-16 pb-10">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Logo className="text-[1.75rem] text-cream [&>span]:text-rose" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/70">{brand.description}</p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-6 flex max-w-sm gap-2 rounded-full bg-cream/10 p-1.5 ring-1 ring-cream/15 focus-within:ring-rose"
            >
              <label htmlFor="news" className="sr-only">Email</label>
              <input id="news" type="email" placeholder="Your email for sweet news" className="min-w-0 flex-1 bg-transparent px-4 text-sm text-cream placeholder:text-cream/50 focus:outline-none" />
              <button className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-raspberry-deep">Join</button>
            </form>
          </div>

          <div>
            <p className="font-script text-2xl text-rose">visit us</p>
            <ul className="mt-4 space-y-3 text-sm text-cream/80">
              <li className="flex gap-3"><MapPinIcon className="mt-0.5 size-4 shrink-0 text-rose" />{brand.contact.address}</li>
              <li className="flex gap-3"><ClockIcon className="mt-0.5 size-4 shrink-0 text-rose" />{brand.contact.hours}</li>
              <li className="flex gap-3"><PhoneIcon className="mt-0.5 size-4 shrink-0 text-rose" />{brand.contact.phone}</li>
              <li className="flex gap-3"><MailIcon className="mt-0.5 size-4 shrink-0 text-rose" />{brand.contact.email}</li>
            </ul>
          </div>

          <div>
            <p className="font-script text-2xl text-rose">explore</p>
            <ul className="mt-4 grid grid-cols-2 gap-3 text-sm text-cream/80 md:grid-cols-1">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <button type="button" onClick={() => scrollToId(l.id)} className="hover:text-cream">{l.label}</button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-16 font-display text-[18vw] leading-none font-medium tracking-tighter text-cream/[0.06] select-none md:text-[10rem]" aria-hidden>
          Crème &amp; Crumb
        </p>

        <div className="mt-6 flex flex-col gap-3 border-t border-cream/10 pt-6 text-xs text-cream/50 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {brand.name}. Baked with love in Bengaluru.</p>
          <Link to="/admin" className="hover:text-cream">Owner dashboard</Link>
        </div>
      </div>
    </footer>
  )
}
