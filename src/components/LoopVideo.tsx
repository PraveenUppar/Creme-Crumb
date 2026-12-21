import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { PauseIcon, PlayIcon } from 'lucide-react'
import BakeImage from '@/components/BakeImage'
import { cn } from '@/lib/utils'

type Props = { name: string; alt: string; tint?: string; className?: string; priority?: boolean }

/**
 * Silent looping clip from public/videos. Shows its still first, downloads only
 * when it nears the screen, and pauses off screen. People who prefer reduced
 * motion get the still, with a button to play it.
 */
export default function LoopVideo({ name, alt, tint, className, priority }: Props) {
  const reduceMotion = useReducedMotion()
  const ref = useRef<HTMLVideoElement>(null)
  const [choice, setChoice] = useState<'play' | 'pause' | null>(null)
  const [playing, setPlaying] = useState(false)
  const [started, setStarted] = useState(false)
  const wanted = choice ? choice === 'play' : !reduceMotion

  useEffect(() => {
    const video = ref.current
    if (!video) return
    if (!wanted) {
      video.pause()
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        // Phones on low power can refuse autoplay: the still simply stays, with a play button.
        if (entry.isIntersecting) video.play().catch(() => undefined)
        else video.pause()
      },
      { rootMargin: '100px' },
    )
    io.observe(video)
    return () => io.disconnect()
  }, [wanted])

  const toggle = () => {
    setChoice(playing ? 'pause' : 'play')
    // Called straight from the tap, which browsers always allow.
    if (!playing) ref.current?.play().catch(() => undefined)
  }

  return (
    <div className={cn('relative overflow-hidden', className)}>
      <BakeImage src={`/videos/${name}.jpg`} alt={alt} tint={tint} priority={priority} className="absolute inset-0 size-full" />
      <video
        ref={ref}
        src={`/videos/${name}.mp4`}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
        tabIndex={-1}
        onPlaying={() => {
          setPlaying(true)
          setStarted(true)
        }}
        onPause={() => setPlaying(false)}
        className={cn('absolute inset-0 size-full object-cover transition-opacity duration-500', started ? 'opacity-100' : 'opacity-0')}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? 'Pause video' : 'Play video'}
        className="absolute right-3 bottom-3 grid size-11 place-items-center rounded-full bg-cream/80 text-cocoa backdrop-blur transition-colors hover:bg-cream"
      >
        {playing ? <PauseIcon className="size-4" /> : <PlayIcon className="size-4 translate-x-px" />}
      </button>
    </div>
  )
}
