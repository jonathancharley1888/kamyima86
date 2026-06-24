import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function AboutExperience() {
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const leftCol = el.querySelector('.about-left')
    const rightCol = el.querySelector('.about-right')

    gsap.set(leftCol, { opacity: 0, x: -40 })
    gsap.set(rightCol, { opacity: 0, x: 40 })

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: 'top 70%',
        toggleActions: 'play none none none',
      },
    })
    tl.to(leftCol, { opacity: 1, x: 0, duration: 1, ease: 'power3.out' })
    tl.to(rightCol, { opacity: 1, x: 0, duration: 1, ease: 'power3.out' }, '-=0.7')

    // Parallax on image
    if (imageRef.current) {
      gsap.to(imageRef.current, {
        y: -60,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.5,
        },
      })
    }

    return () => { tl.kill() }
  }, [])

  const scrollToHours = () => {
    document.getElementById('hours')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative bg-obsidian"
      style={{ zIndex: 1, padding: '120px 0' }}
    >
      <div className="mx-auto px-6 lg:px-12" style={{ maxWidth: '1200px' }}>
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Left column — text */}
          <div className="about-left lg:w-[55%]">
            <span className="font-mono-label text-muted-parchment uppercase block mb-4" style={{ fontSize: '11px', letterSpacing: '0.16em' }}>
              THE EXPERIENCE
            </span>
            <h2
              className="font-heading text-parchment mb-8"
              style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 400, letterSpacing: '0.01em', lineHeight: 1.2 }}
            >
              Where Izakaya Tradition Meets Modern Elegance
            </h2>
            <div className="space-y-5 mb-10">
              <p className="text-muted-parchment font-body" style={{ fontSize: '15px', lineHeight: 1.75 }}>
                At Kamiya 86, we bring together the convivial spirit of a traditional Japanese izakaya with the refined artistry of a modern sushi bar. Every evening, our chefs transform the freshest fish and premium ingredients into edible works of art — from meticulously crafted nigiri to boldly inventive signature rolls.
              </p>
              <p className="text-muted-parchment font-body" style={{ fontSize: '15px', lineHeight: 1.75 }}>
                Our story is one of passion and precision. Inspired by the izakayas of Tokyo and the coastal flavors of Jacksonville Beach, we've created a space where guests can gather, celebrate, and discover the extraordinary.
              </p>
              <p className="text-muted-parchment font-body" style={{ fontSize: '15px', lineHeight: 1.75 }}>
                Step inside and feel the warmth — the glow of amber pendant lights, the rhythm of the sushi bar, the aroma of fresh wasabi and ginger. This is more than a meal. This is Kamiya 86.
              </p>
            </div>
            <button
              onClick={scrollToHours}
              className="px-9 py-3.5 text-[#0A0A0A] font-semibold transition-all duration-300 hover:scale-[1.03]"
              style={{
                backgroundColor: '#F4A460',
                fontSize: '13px',
                letterSpacing: '0.04em',
                borderRadius: '24px',
                fontFamily: "'Inter', sans-serif",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#F5B878')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#F4A460')}
            >
              RESERVE A TABLE
            </button>
          </div>

          {/* Right column — image */}
          <div className="about-right lg:w-[45%] overflow-hidden" style={{ borderRadius: '4px' }}>
            <div ref={imageRef} className="w-full" style={{ aspectRatio: '4/5' }}>
              <img
                src="/images/restaurant-interior.jpg"
                alt="Kamiya 86 interior — warm amber lighting, dark wood bar, sake bottles"
                className="w-full h-full object-cover"
                style={{ borderRadius: '4px' }}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
