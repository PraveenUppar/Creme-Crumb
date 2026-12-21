import { ArrowUpRightIcon } from 'lucide-react'
import AnimatedContent from '@/components/reactbits/AnimatedContent'
import BakeImage from '@/components/BakeImage'
import LoopVideo from '@/components/LoopVideo'
import SectionHeading from '@/components/sections/SectionHeading'
import { galleryPhotos, type GalleryPhoto } from '@/data/gallery'
import { cn } from '@/lib/utils'
import { useShopProducts } from '@/store/catalogue'
import { useShopFilter } from '@/store/shopFilter'

export default function Gallery() {
  const products = useShopProducts()
  const openQuickView = useShopFilter((s) => s.openQuickView)

  return (
    <section id="gallery" className="bg-card py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="from our kitchen" title="Caught just before the first bite" />

        {/* The four portrait photos set the row height; the video fills the two rows beside them. */}
        <AnimatedContent stagger={0.08} distance={30} className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          <LoopVideo
            name="pour-ganache"
            alt="Dark chocolate ganache poured over a layered cake"
            tint="from-cocoa-soft to-gold/40"
            className="col-span-2 aspect-[4/5] rounded-[2rem] md:row-span-2 md:aspect-auto"
          />
          {galleryPhotos.map((photo) => {
            // A hidden product keeps its photo, but the photo stops being a link.
            const forSale = products.some((p) => p.id === photo.productId)
            return <Tile key={photo.image} photo={photo} onOpen={forSale && photo.productId ? () => openQuickView(photo.productId!) : undefined} />
          })}
        </AnimatedContent>
      </div>
    </section>
  )
}

function Tile({ photo, onOpen }: { photo: GalleryPhoto; onOpen?: () => void }) {
  const shape = photo.wide ? 'col-span-2 aspect-[5/3]' : 'aspect-[4/5]'
  const content = (
    <>
      <BakeImage
        src={photo.image}
        alt={photo.alt}
        sizes={photo.wide ? '(min-width: 768px) 548px, 100vw' : '(min-width: 768px) 270px, 50vw'}
        className="absolute inset-0 size-full"
        imgClassName={onOpen && 'group-hover:scale-105'}
      />
      <span className="absolute bottom-2 left-2 flex max-w-[calc(100%-1rem)] items-center gap-1 rounded-full bg-cream/90 px-2.5 py-1.5 md:bottom-3 md:left-3 md:px-3 text-xs font-semibold text-cocoa backdrop-blur">
        <span className="truncate">{photo.caption}</span>
        {onOpen && <ArrowUpRightIcon className="size-3.5 shrink-0 text-primary" />}
      </span>
    </>
  )
  const className = cn('group relative block overflow-hidden rounded-[1.5rem] text-left md:rounded-[2rem]', shape)

  return onOpen ? (
    <button type="button" onClick={onOpen} className={className}>{content}</button>
  ) : (
    <div className={className}>{content}</div>
  )
}
