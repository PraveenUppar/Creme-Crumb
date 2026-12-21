/**
 * Mock catalogue. Image paths match docs/image-prompts.md, so generated
 * photos drop in without code changes. Until a photo exists, <BakeImage>
 * shows a soft branded placeholder instead.
 */

export type CategoryId = 'cakes' | 'pastries' | 'small-bakes' | 'custom'

export type Category = {
  id: CategoryId
  name: string
  blurb: string
  image: string
  tint: string // placeholder gradient tint while photos are pending
}

export type Variant = { id: string; label: string; price: number }

export type Product = {
  id: string
  name: string
  category: CategoryId
  description: string
  image: string
  variants: Variant[]
  tags: Array<'bestseller' | 'new' | 'seasonal' | 'eggless-option'>
  rating: number
  reviews: number
  stock: number
  tint: string
  /** Hidden from the shop by the owner. */
  hidden?: boolean
}

export const categories: Category[] = [
  { id: 'cakes', name: 'Cakes', blurb: 'Layered, whipped & celebrated', image: '/images/categories/cat-cakes.webp', tint: 'from-rose to-rose-soft' },
  { id: 'pastries', name: 'Pastries', blurb: 'Laminated with real butter', image: '/images/categories/cat-pastries.webp', tint: 'from-gold/60 to-cream-deep' },
  { id: 'small-bakes', name: 'Small Bakes', blurb: 'Macarons, cupcakes & cookies', image: '/images/categories/cat-macarons-cupcakes.webp', tint: 'from-pistachio to-cream-deep' },
  { id: 'custom', name: 'Custom Cakes', blurb: 'Designed around your day', image: '/images/categories/cat-custom.webp', tint: 'from-rose-soft to-cream' },
]

const cakeSizes = (half: number): Variant[] => [
  { id: '500g', label: '500 g', price: half },
  { id: '1kg', label: '1 kg', price: Math.round((half * 1.85) / 10) * 10 - 1 },
]

export const products: Product[] = [
  {
    id: 'raspberry-rose-velvet',
    name: 'Raspberry Rose Velvet',
    category: 'cakes',
    description: 'Red velvet sponge, raspberry compote and rose-scented mascarpone cream, finished with gold leaf.',
    image: '/images/products/raspberry-rose-velvet.webp',
    variants: cakeSizes(1499),
    tags: ['bestseller', 'eggless-option'],
    rating: 4.9,
    reviews: 312,
    stock: 14,
    tint: 'from-raspberry/70 to-rose',
  },
  {
    id: 'belgian-chocolate-truffle',
    name: 'Belgian Chocolate Truffle',
    category: 'cakes',
    description: 'Dark chocolate sponge soaked in espresso syrup, layered with 54% Belgian ganache.',
    image: '/images/products/belgian-chocolate-truffle.webp',
    variants: cakeSizes(1299),
    tags: ['bestseller', 'eggless-option'],
    rating: 4.8,
    reviews: 486,
    stock: 20,
    tint: 'from-cocoa/80 to-cocoa-soft',
  },
  {
    id: 'pistachio-rose',
    name: 'Pistachio & Rose',
    category: 'cakes',
    description: 'Pistachio sponge, rose buttercream and crushed Iranian pistachios. Our signature.',
    image: '/images/products/pistachio-rose.webp',
    variants: cakeSizes(1699),
    tags: ['new'],
    rating: 4.9,
    reviews: 128,
    stock: 8,
    tint: 'from-pistachio to-rose-soft',
  },
  {
    id: 'strawberry-shortcake',
    name: 'Strawberry Shortcake',
    category: 'cakes',
    description: 'Feather-light Japanese chiffon with fresh Mahabaleshwar strawberries and chantilly cream.',
    image: '/images/products/strawberry-shortcake.webp',
    variants: cakeSizes(1399),
    tags: ['seasonal'],
    rating: 4.7,
    reviews: 204,
    stock: 10,
    tint: 'from-rose to-cream',
  },
  {
    id: 'lotus-biscoff-cheesecake',
    name: 'Lotus Biscoff Cheesecake',
    category: 'cakes',
    description: 'Baked New York cheesecake on a Biscoff crumb, crowned with caramelised biscuit spread.',
    image: '/images/products/lotus-biscoff-cheesecake.webp',
    variants: cakeSizes(1599),
    tags: ['bestseller'],
    rating: 4.8,
    reviews: 391,
    stock: 12,
    tint: 'from-gold/70 to-cream-deep',
  },
  {
    id: 'mango-passionfruit-entremet',
    name: 'Mango Passionfruit Entremet',
    category: 'cakes',
    description: 'Alphonso mango mousse, passionfruit curd and almond dacquoise under a mirror glaze.',
    image: '/images/products/mango-passionfruit-entremet.webp',
    variants: cakeSizes(1799),
    tags: ['seasonal', 'new'],
    rating: 4.9,
    reviews: 76,
    stock: 6,
    tint: 'from-gold to-rose-soft',
  },
  {
    id: 'butter-croissant',
    name: 'Butter Croissant',
    category: 'pastries',
    description: '72-hour laminated dough with French butter. Shatteringly crisp, honeycomb inside.',
    image: '/images/products/butter-croissant.webp',
    variants: [{ id: '1pc', label: '1 pc', price: 180 }, { id: '4pc', label: 'Box of 4', price: 680 }],
    tags: ['bestseller'],
    rating: 4.9,
    reviews: 642,
    stock: 40,
    tint: 'from-gold/60 to-cream',
  },
  {
    id: 'almond-croissant',
    name: 'Almond Croissant',
    category: 'pastries',
    description: 'Twice-baked with almond frangipane, toasted flakes and a snow of icing sugar.',
    image: '/images/products/almond-croissant.webp',
    variants: [{ id: '1pc', label: '1 pc', price: 240 }, { id: '4pc', label: 'Box of 4', price: 920 }],
    tags: [],
    rating: 4.8,
    reviews: 233,
    stock: 24,
    tint: 'from-gold/50 to-cream-deep',
  },
  {
    id: 'pain-au-chocolat',
    name: 'Pain au Chocolat',
    category: 'pastries',
    description: 'Flaky butter layers wrapped around two batons of dark chocolate.',
    image: '/images/products/pain-au-chocolat.webp',
    variants: [{ id: '1pc', label: '1 pc', price: 220 }, { id: '4pc', label: 'Box of 4', price: 840 }],
    tags: [],
    rating: 4.7,
    reviews: 198,
    stock: 30,
    tint: 'from-cocoa-soft/70 to-gold/40',
  },
  {
    id: 'seasonal-fruit-tart',
    name: 'Seasonal Fruit Tart',
    category: 'pastries',
    description: 'Sablé shell, Madagascan vanilla custard and the market’s best fruit, glazed.',
    image: '/images/products/seasonal-fruit-tart.webp',
    variants: [{ id: 'mini', label: 'Mini', price: 260 }, { id: 'large', label: '8 inch', price: 1199 }],
    tags: ['seasonal'],
    rating: 4.8,
    reviews: 141,
    stock: 15,
    tint: 'from-raspberry/50 to-pistachio/60',
  },
  {
    id: 'cinnamon-roll',
    name: 'Cinnamon Roll',
    category: 'pastries',
    description: 'Brioche swirled with Ceylon cinnamon and brown sugar, drenched in cream-cheese glaze.',
    image: '/images/products/cinnamon-roll.webp',
    variants: [{ id: '1pc', label: '1 pc', price: 220 }, { id: '4pc', label: 'Box of 4', price: 820 }],
    tags: ['eggless-option'],
    rating: 4.7,
    reviews: 167,
    stock: 18,
    tint: 'from-gold/60 to-rose-soft',
  },
  {
    id: 'macarons-box',
    name: 'French Macarons',
    category: 'small-bakes',
    description: 'Rose, pistachio, vanilla, raspberry, chocolate and salted caramel in a gift box.',
    image: '/images/products/macarons-box.webp',
    variants: [{ id: '6', label: 'Box of 6', price: 540 }, { id: '12', label: 'Box of 12', price: 990 }],
    tags: ['bestseller'],
    rating: 4.9,
    reviews: 408,
    stock: 22,
    tint: 'from-rose to-pistachio',
  },
  {
    id: 'cupcakes-box',
    name: 'Rose Vanilla Cupcakes',
    category: 'small-bakes',
    description: 'Vanilla bean cupcakes with a raspberry heart and a rose buttercream swirl.',
    image: '/images/products/cupcakes-box.webp',
    variants: [{ id: '6', label: 'Box of 6', price: 720 }, { id: '12', label: 'Box of 12', price: 1380 }],
    tags: ['eggless-option'],
    rating: 4.7,
    reviews: 152,
    stock: 16,
    tint: 'from-rose-soft to-gold/40',
  },
  {
    id: 'brown-butter-cookies',
    name: 'Brown Butter Cookies',
    category: 'small-bakes',
    description: 'Thick, chewy and nutty, with dark chocolate chunks and Maldon sea salt.',
    image: '/images/products/brown-butter-cookies.webp',
    variants: [{ id: '4', label: 'Box of 4', price: 360 }, { id: '8', label: 'Box of 8', price: 680 }],
    tags: ['new'],
    rating: 4.8,
    reviews: 219,
    stock: 35,
    tint: 'from-cocoa-soft/60 to-gold/50',
  },
  {
    id: 'custom-birthday',
    name: 'Celebration Cake',
    category: 'custom',
    description: 'Ruffles, drips, macarons and fresh flowers, designed with you. Price from 1 kg.',
    image: '/images/products/custom-birthday.webp',
    variants: [{ id: '1kg', label: '1 kg', price: 2899 }, { id: '2kg', label: '2 kg', price: 5299 }],
    tags: ['eggless-option'],
    rating: 5.0,
    reviews: 94,
    stock: 5,
    tint: 'from-rose to-gold/50',
  },
  {
    id: 'custom-wedding-tier',
    name: 'Three-Tier Wedding Cake',
    category: 'custom',
    description: 'Piped lace, cascading blush roses and your choice of three flavours. Serves ~60.',
    image: '/images/products/custom-wedding-tier.webp',
    variants: [{ id: '4kg', label: '4 kg', price: 12999 }],
    tags: [],
    rating: 5.0,
    reviews: 41,
    stock: 2,
    tint: 'from-cream-deep to-rose-soft',
  },
]

export const tagLabels: Record<Product['tags'][number], string> = {
  bestseller: 'Bestseller',
  new: 'New',
  seasonal: 'Seasonal',
  'eggless-option': 'Eggless option',
}
