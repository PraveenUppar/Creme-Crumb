import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { MenuIcon, ShoppingBagIcon } from 'lucide-react'
import Logo from '@/components/brand/Logo'
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet'
import { navLinks } from '@/data/nav'
import { scrollToId } from '@/hooks/useLenis'
import { brand } from '@/lib/brand'
import { cn } from '@/lib/utils'
import { useCart, useCartSummary } from '@/store/cart'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const openCart = useCart((s) => s.open)
  const { count } = useCartSummary()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id: string) => {
    setMenuOpen(false)
    // wait for the sheet to close before scrolling
    setTimeout(() => scrollToId(id), menuOpen ? 220 : 0)
  }

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,backdrop-filter] duration-500 ease-soft',
        scrolled ? 'bg-cream/80 shadow-[0_1px_0_var(--border)] backdrop-blur-xl' : 'bg-transparent',
      )}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:h-[4.5rem]">
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          className="-ml-2 grid size-11 place-items-center rounded-full text-cocoa transition-colors hover:bg-rose-soft md:hidden"
          aria-label="Open menu"
        >
          <MenuIcon className="size-5" />
        </button>

        <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }} aria-label={`${brand.name} home`}>
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <button
                type="button"
                onClick={() => go(l.id)}
                className="rounded-full px-4 py-2 text-sm font-medium text-cocoa/80 transition-colors hover:bg-rose-soft hover:text-cocoa"
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={openCart}
          className="relative -mr-2 grid size-11 place-items-center rounded-full text-cocoa transition-colors hover:bg-rose-soft"
          aria-label={`Open cart, ${count} items`}
        >
          <ShoppingBagIcon className="size-5" />
          <AnimatePresence>
            {count > 0 && (
              <motion.span
                key={count}
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.4, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 22 }}
                className="tabular absolute top-1 right-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground"
              >
                {count}
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </nav>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" className="w-[85%] max-w-sm border-none bg-cream p-0">
          <div className="flex h-full flex-col px-6 pt-6 pb-10">
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <Logo />
            <ul className="mt-12 space-y-1">
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.05, ease: [0.22, 1, 0.36, 1], duration: 0.5 }}
                >
                  <button type="button" onClick={() => go(l.id)} className="w-full py-3 text-left font-display text-3xl text-cocoa">
                    {l.label}
                  </button>
                </motion.li>
              ))}
            </ul>
            <div className="mt-auto space-y-1 text-sm text-muted-foreground">
              <p className="font-script text-2xl text-primary">come say hello</p>
              <p>{brand.contact.address}</p>
              <p>{brand.contact.hours}</p>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  )
}
