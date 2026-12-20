import ScrollVelocity from '@/components/reactbits/ScrollVelocity'

const words = ['Celebration cakes', 'Butter croissants', 'French macarons', 'Eggless on request', 'Same-day delivery']

/** Scroll-reactive ribbon between hero and collections. */
export default function Marquee() {
  return (
    <div className="overflow-hidden py-4">
    <div className="relative -mx-4 -rotate-1 border-y border-raspberry-deep bg-primary py-3 text-primary-foreground">
      <ScrollVelocity
        texts={[
          <span key="a" className="font-display text-2xl italic sm:text-3xl">
            {words.map((w) => (
              <span key={w} className="inline-flex items-center">
                {w}
                <span className="mx-6 font-sans text-base not-italic text-rose">✦</span>
              </span>
            ))}
          </span>,
        ]}
        velocity={40}
        numCopies={4}
        fadeEdges={false}
      />
    </div>
    </div>
  )
}
