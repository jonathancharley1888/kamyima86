import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChevronLeft, ChevronRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const dishes = [
  { name: 'Lobster General Roll', price: '$19.50', tags: ['POPULAR', 'RAW'], image: '/images/lobster-general-roll.jpg' },
  { name: 'Alex 1986 Roll', price: '$17.50', tags: ["CHEF'S CHOICE", 'RAW'], image: '/images/alex-1986-roll.jpg' },
  { name: 'Kamiya Roll', price: '$17.50', tags: ['SIGNATURE', 'RAW'], image: '/images/kamiya-roll.jpg' },
  { name: 'Volcano Roll', price: '$16.50', tags: ['POPULAR'], image: '/images/volcano-roll.jpg' },
  { name: 'Pink Lady Roll', price: '$18.50', tags: ['RAW'], image: '/images/pink-lady-roll.jpg' },
  { name: 'Yummy Roll', price: '$14.50', tags: ['RAW'], image: '/images/yummy-roll.jpg' },
  { name: 'Crazy Dynamite Roll', price: '$13.50', tags: ['COOKED'], image: '/images/crazy-dynamite-roll.jpg' },
  { name: 'Rainbow Roll', price: '$13.50', tags: ['RAW'], image: '/images/rainbow-roll.jpg' },
]

export default function FeaturedDishes() {
  const sectionRef = useRef<HTMLElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const cards = el.querySelectorAll('.dish-card')
    gsap.set(cards, { opacity: 0, y: 60 })

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    })
    tl.to(cards, { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out' })

    return () => { tl.kill() }
  }, [])

  const scroll = (dir: number) => {
    const el = scrollRef.current
    if (!el) return
    el.scrollBy({ left: dir * 320, behavior: 'smooth' })
  }

  return (
    <section
      ref={sectionRef}
      id="featured"
      className="relative bg-obsidian"
      style={{ zIndex: 1, padding: '120px 0' }}
    >
      <div className="mx-auto px-6 lg:px-12" style={{ maxWidth: '1200px' }}>
        {/* Section label */}
        <div className="text-center mb-4">
          <span
            className="font-mono-label text-muted-parchment uppercase"
            style={{ fontSize: '11px', letterSpacing: '0.16em' }}
          >
            SIGNATURE CREATIONS
          </span>
          <div className="mx-auto mt-3" style={{ width: '40px', height: '1px', backgroundColor: 'rgba(245, 240, 232, 0.35)' }} />
        </div>

        {/* Heading */}
        <h2
          className="font-heading text-parchment text-center mx-auto mb-16"
          style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 400, letterSpacing: '0.01em', maxWidth: '600px' }}
        >
          Crafted with Precision, Served with Soul
        </h2>

        {/* Scroll controls */}
        <div className="flex justify-end gap-3 mb-6">
          <button
            onClick={() => scroll(-1)}
            className="w-12 h-12 rounded-full border border-gold bg-transparent flex items-center justify-center text-gold transition-all duration-300 hover:bg-[rgba(212,165,116,0.2)]"
            aria-label="Scroll left"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => scroll(1)}
            className="w-12 h-12 rounded-full border border-gold bg-transparent flex items-center justify-center text-gold transition-all duration-300 hover:bg-[rgba(212,165,116,0.2)]"
            aria-label="Scroll right"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Dish gallery */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide pb-4"
          style={{ scrollSnapType: 'x mandatory' }}
        >
          {dishes.map((dish, i) => (
            <div
              key={i}
              className="dish-card flex-shrink-0 relative overflow-hidden cursor-pointer group"
              style={{
                width: 'clamp(260px, 25vw, 300px)',
                aspectRatio: '3/4',
                scrollSnapAlign: 'start',
                borderRadius: '2px',
              }}
            >
              <img
                src={dish.image}
                alt={dish.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                loading="lazy"
              />
              {/* Gradient overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(to bottom, transparent 40%, rgba(10,10,10,0.85) 100%)',
                }}
              />
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex flex-wrap gap-2 mb-3">
                  {dish.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-label"
                      style={{
                        fontSize: '9px',
                        letterSpacing: '0.12em',
                        color: 'rgba(244, 164, 96, 0.7)',
                        border: '1px solid rgba(244, 164, 96, 0.4)',
                        padding: '4px 10px',
                        borderRadius: '12px',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-parchment font-body" style={{ fontSize: '15px', fontWeight: 500 }}>
                  {dish.name}
                </h3>
                <span className="font-mono-label text-amber mt-1 block" style={{ fontSize: '11px', letterSpacing: '0.12em' }}>
                  {dish.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
