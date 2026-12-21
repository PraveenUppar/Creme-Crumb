import CartDrawer from '@/components/cart/CartDrawer'
import CheckoutSheet from '@/components/checkout/CheckoutSheet'
import Footer from '@/components/layout/Footer'
import Navbar from '@/components/layout/Navbar'
import Categories from '@/components/sections/Categories'
import Gallery from '@/components/sections/Gallery'
import Hero from '@/components/sections/Hero'
import Marquee from '@/components/sections/Marquee'
import Reviews from '@/components/sections/Reviews'
import Shop from '@/components/sections/Shop'
import Story from '@/components/sections/Story'
import QuickView from '@/components/shop/QuickView'
import { Toaster } from '@/components/ui/sonner'
import { useLenis } from '@/hooks/useLenis'

export default function StorePage() {
  useLenis()

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Categories />
        <Shop />
        <Story />
        <Gallery />
        <Reviews />
      </main>
      <Footer />
      <QuickView />
      <CartDrawer />
      <CheckoutSheet />
      <Toaster position="bottom-center" offset={20} mobileOffset={16} />
    </>
  )
}
