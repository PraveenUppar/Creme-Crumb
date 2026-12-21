import { PlusIcon, StarIcon } from 'lucide-react'
import { toast } from 'sonner'
import BakeImage from '@/components/BakeImage'
import { tagLabels, type Product } from '@/data/products'
import { formatPrice } from '@/lib/format'
import { useCart } from '@/store/cart'
import { useShopFilter } from '@/store/shopFilter'

export default function ProductCard({ product }: { product: Product }) {
  const add = useCart((s) => s.add)
  const openQuickView = useShopFilter((s) => s.openQuickView)
  const base = product.variants[0]
  const tag = product.tags.find((t) => t !== 'eggless-option')

  const soldOut = product.stock === 0

  const quickAdd = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!add(product.id, base.id)) {
      toast(`That’s all the ${product.name} we have today`)
      return
    }
    toast.success(`${product.name} added`, { description: `${base.label} · ${formatPrice(base.price)}` })
  }

  return (
    <article
      onClick={() => openQuickView(product.id)}
      className="group relative flex cursor-pointer flex-col"
    >
      <div className="relative">
        <BakeImage
          src={product.image}
          alt={product.name}
          sizes="(min-width: 1024px) 270px, (min-width: 768px) 33vw, 50vw"
          tint={product.tint}
          className="aspect-[4/5] rounded-[1.75rem]"
          imgClassName="group-hover:scale-105"
        />
        {(soldOut || tag) && (
          <span className="absolute top-3 left-3 rounded-full bg-cream/90 px-2.5 py-1 text-[10px] font-bold tracking-wider text-cocoa uppercase backdrop-blur">
            {soldOut ? 'Sold out' : tag && tagLabels[tag]}
          </span>
        )}
        <button
          type="button"
          onClick={quickAdd}
          disabled={soldOut}
          aria-label={soldOut ? `${product.name} is sold out` : `Add ${product.name} to cart`}
          className="absolute right-3 bottom-3 grid size-11 place-items-center rounded-full bg-cream text-cocoa shadow-md transition-all duration-300 ease-soft hover:bg-primary hover:text-primary-foreground active:scale-90 disabled:hidden"
        >
          <PlusIcon className="size-5" />
        </button>
      </div>

      <div className="mt-3 px-1">
        {product.reviews > 0 && <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <StarIcon className="size-3.5 fill-gold text-gold" />
          <span className="tabular font-semibold text-cocoa">{product.rating.toFixed(1)}</span>
          <span className="tabular">({product.reviews})</span>
        </div>}
        <h3 className="mt-1 font-display text-[1.05rem] leading-snug font-medium sm:text-lg">{product.name}</h3>
        <p className="tabular mt-1 text-sm font-semibold text-primary">
          {product.variants.length > 1 && <span className="mr-1 text-xs font-medium text-muted-foreground">from</span>}
          {formatPrice(base.price)}
        </p>
      </div>
    </article>
  )
}
