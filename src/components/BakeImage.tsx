import { useState } from 'react'
import { cn } from '@/lib/utils'

type Props = {
  src: string
  alt: string
  tint?: string
  className?: string
  imgClassName?: string
  priority?: boolean
  /** Displayed width, so phones download the small version. */
  sizes?: string
}

/**
 * Image with a soft branded placeholder. While the real photo is missing
 * (or still loading) it shows a palette gradient with a monogram, so the
 * layout always looks finished.
 */
export default function BakeImage({ src, alt, tint = 'from-rose-soft to-cream-deep', className, imgClassName, priority, sizes = '100vw' }: Props) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading')

  return (
    <div className={cn('relative overflow-hidden bg-gradient-to-br', tint, className)}>
      {status !== 'loaded' && (
        <div aria-hidden className="absolute inset-0 grid place-items-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.55),transparent_55%)]" />
          <span className="relative font-script text-5xl text-cocoa/25 select-none">C&amp;C</span>
        </div>
      )}
      {src && status !== 'error' && (
        <img
          sizes={sizes}
          srcSet={src.endsWith('.webp') ? `${src.replace(/\.webp$/, '-640.webp')} 640w, ${src} 1280w` : undefined}
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={cn(
            'absolute inset-0 size-full object-cover transition-[opacity,scale] duration-700 ease-soft',
            status === 'loaded' ? 'opacity-100 scale-100' : 'opacity-0 scale-105',
            imgClassName,
          )}
        />
      )}
    </div>
  )
}
