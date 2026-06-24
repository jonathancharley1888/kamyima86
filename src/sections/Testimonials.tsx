import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Star } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const reviews = [
  {
    text: "The BEST sushi we have ever had! If this restaurant was in our hometown, we would be regulars. The specials on Sunday are so good too. Lobster roll, 1864, and Yummy roll were the best! The atmosphere is so nice and fancy.",
    author: 'Stacey Roseman',
    stars: 5,
  },
  {
    text: "Lovely food and the selection is amazing!! The price is perfect because the sushi is totally worth it!! The customer service was great! She was attentive and always knew when to come to the table and check on us!",
    author: 'Syi Palmer',
    stars: 5,
  },
  {
    text: "I'm picky about sushi — who isn't? Went here on a recommendation and it was very impressive! The sashimi was fresh and the portions were generous. Some great salad choices, and a few interesting rolls. I look forward to working my way through the menu!",
    author: 'wescoast001',
    stars: 5,
  },
]

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const cards = el.querySelectorAll('.testimonial-card')
    gsap.set(cards, { opacity: 0, y: 40 })

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: 'top 75%',
        toggleActions: 'play none none none',
      },
    })
    tl.to(cards, { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' })

    return () => { tl.kill() }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="reviews"
      className="relative bg-charcoal"
      style={{ zIndex: 1, padding: '120px 0', borderTop: '1px solid rgba(245, 240, 232, 0.06)' }}
    >
      <div className="mx-auto px-6 lg:px-12" style={{ maxWidth: '1200px' }}>
        {/* Section label */}
        <div className="text-center mb-4">
          <span className="font-mono-label text-muted-parchment uppercase" style={{ fontSize: '11px', letterSpacing: '0.16em' }}>
            GUEST STORIES
          </span>
        </div>
        <h2
          className="font-heading text-parchment text-center mb-16"
          style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 400, letterSpacing: '0.01em' }}
        >
          What Our Guests Say
        </h2>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <div
              key={i}
              className="testimonial-card relative p-10 bg-charcoal transition-all duration-300 hover:shadow-lg"
              style={{
                border: '1px solid rgba(245, 240, 232, 0.06)',
                borderRadius: '2px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(244, 164, 96, 0.2)'
                e.currentTarget.style.boxShadow = '0 4px 24px rgba(244, 164, 96, 0.06)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(245, 240, 232, 0.06)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              {/* Quote mark */}
              <span
                className="font-heading absolute top-4 left-6"
                style={{ fontSize: '96px', color: 'rgba(244, 164, 96, 0.2)', lineHeight: 1 }}
              >
                &ldquo;
              </span>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: review.stars }).map((_, j) => (
                  <Star key={j} size={16} fill="#F4A460" color="#F4A460" />
                ))}
              </div>

              {/* Review text */}
              <p
                className="text-muted-parchment font-body italic mb-6 relative"
                style={{ fontSize: '15px', lineHeight: 1.75 }}
              >
                {review.text}
              </p>

              {/* Author */}
              <span className="text-parchment font-body block" style={{ fontSize: '13px', fontWeight: 500 }}>
                {review.author}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
