export type GalleryPhoto = {
  image: string
  alt: string
  caption: string
  /** Tapping the photo opens this product. */
  productId?: string
  wide?: boolean
}

export const galleryPhotos: GalleryPhoto[] = [
  { image: '/images/gallery/gallery-01.webp', alt: 'Slice of layered raspberry cake on a vintage plate', caption: 'Raspberry Rose', productId: 'raspberry-rose-velvet' },
  { image: '/images/gallery/gallery-03.webp', alt: 'Cappuccino beside an almond croissant', caption: 'Almond Croissant', productId: 'almond-croissant' },
  { image: '/images/gallery/gallery-04.webp', alt: 'Buttercream rose being piped', caption: 'Piped by hand' },
  { image: '/images/gallery/gallery-05.webp', alt: 'White cake box with a raspberry ribbon beside peonies', caption: 'Ribboned and ready' },
  { image: '/images/gallery/gallery-02.webp', alt: 'Row of macarons fading from raspberry to pistachio', caption: 'French Macarons', productId: 'macarons-box', wide: true },
  { image: '/images/gallery/gallery-06.webp', alt: 'Dessert table with a tiered cake, pastries and roses', caption: 'Celebration Cake', productId: 'custom-birthday', wide: true },
]
