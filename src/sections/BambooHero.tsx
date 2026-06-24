import { useEffect, useRef, useState, useCallback } from 'react'
import gsap from 'gsap'

const bambooImages = ['/images/bamboo-hero.jpg', '/images/bamboo-hero-2.jpg']

const dishSlides = [
  { name: 'Lobster General Roll', price: '$19.50', image: '/images/lobster-general-roll.jpg' },
  { name: 'Alex 1986 Roll', price: '$17.50', image: '/images/alex-1986-roll.jpg' },
  { name: 'Kamiya Roll', price: '$17.50', image: '/images/kamiya-roll.jpg' },
  { name: 'Pink Lady Roll', price: '$18.50', image: '/images/pink-lady-roll.jpg' },
  { name: 'Rainbow Roll', price: '$13.50', image: '/images/rainbow-roll.jpg' },
  { name: 'Volcano Roll', price: '$16.50', image: '/images/volcano-roll.jpg' },
]

const orderUrl = 'https://order.mealkeyway.com/customer/release/index?mid=65307079786536493330706d382f6b644d7a393262673d3d'

export default function BambooHero() {
  const heroRef = useRef<HTMLElement>(null)
  const logoRef = useRef<HTMLImageElement>(null)
  const taglineRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const slideshowRef = useRef<HTMLDivElement>(null)
  const [currentBamboo, setCurrentBamboo] = useState(0)
  const [currentDish, setCurrentDish] = useState(0)

  // Bamboo background crossfade
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBamboo((prev) => (prev + 1) % bambooImages.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  // Dish slideshow - auto advancing
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentDish((prev) => (prev + 1) % dishSlides.length)
    }, 3500)
    return () => clearInterval(interval)
  }, [])

  // Logo watercolor fade-in animation
  useEffect(() => {
    const logo = logoRef.current
    const tagline = taglineRef.current
    const cta = ctaRef.current
    const slideshow = slideshowRef.current
    if (!logo || !tagline || !cta || !slideshow) return

    const tl = gsap.timeline({ delay: 0.3 })

    // Logo: fade in with a "watercolor bloom" effect - start slightly blurred and small, expand and sharpen
    gsap.set(logo, { opacity: 0, scale: 0.85, filter: 'blur(20px) saturate(0%)' })
    tl.to(logo, {
      opacity: 1,
      scale: 1,
      filter: 'blur(0px) saturate(100%)',
      duration: 2.0,
      ease: 'power2.out',
    })

    // Tagline fades in
    gsap.set(tagline, { opacity: 0, y: 20 })
    tl.to(tagline, {
      opacity: 1,
      y: 0,
      duration: 1.0,
      ease: 'power3.out',
    }, '-=0.8')

    // CTA buttons
    gsap.set(cta, { opacity: 0, y: 20 })
    tl.to(cta, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
    }, '-=0.5')

    // Dish slideshow
    gsap.set(slideshow, { opacity: 0, y: 30 })
    tl.to(slideshow, {
      opacity: 1,
      y: 0,
      duration: 1.0,
      ease: 'power3.out',
    }, '-=0.3')

    return () => { tl.kill() }
  }, [])

  const goToDish = useCallback((index: number) => {
    setCurrentDish(index)
  }, [])

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative w-full overflow-hidden"
      style={{ minHeight: '100vh' }}
    >
      {/* Bamboo background slideshow */}
      <div className="absolute inset-0">
        {bambooImages.map((img, i) => (
          <div
            key={img}
            className="absolute inset-0 transition-opacity duration-[2000ms] ease-in-out"
            style={{ opacity: i === currentBamboo ? 1 : 0 }}
          >
            <img
              src={img}
              alt="Bamboo forest"
              className="w-full h-full object-cover"
              style={{ filter: 'brightness(0.4)' }}
            />
          </div>
        ))}
        {/* Dark gradient overlay for readability */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to bottom, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0.6) 50%, rgba(10,10,10,0.95) 100%)',
          }}
        />
      </div>

      {/* Content */}
      <div
        className="relative flex flex-col items-center justify-center px-6 text-center"
        style={{ zIndex: 2, minHeight: '100vh', paddingTop: '80px', paddingBottom: '60px' }}
      >
        {/* Watercolor Logo */}
        <img
          ref={logoRef}
          src="/images/kamiya86-logo.png"
          alt="Kamiya 86"
          className="w-full max-w-lg mb-6"
          style={{ opacity: 0 }}
        />

        {/* Tagline */}
        <p
          ref={taglineRef}
          className="font-mono-label uppercase tracking-[0.16em] text-muted-parchment mb-8"
          style={{ fontSize: '12px', letterSpacing: '0.2em', opacity: 0 }}
        >
          The Perfect Blend of Japanese Izakaya and Sushi Bar
        </p>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 mb-16" style={{ opacity: 0 }}>
          <a
            href={orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-4 font-semibold text-[#0A0A0A] transition-all duration-300 hover:scale-105 hover:shadow-lg"
            style={{
              backgroundColor: '#F4A460',
              fontSize: '15px',
              letterSpacing: '0.12em',
              fontFamily: "'Inter', sans-serif",
              borderRadius: '4px',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#F5B878')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#F4A460')}
          >
            ORDER NOW
          </a>
          <button
            onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-10 py-4 text-parchment font-medium transition-all duration-300 hover:bg-[rgba(212,165,116,0.15)] hover:border-[#F5B878]"
            style={{
              border: '1px solid #D4A574',
              fontSize: '14px',
              letterSpacing: '0.08em',
              fontFamily: "'Inter', sans-serif",
              borderRadius: '4px',
            }}
          >
            VIEW MENU
          </button>
        </div>

        {/* Dish Slideshow */}
        <div ref={slideshowRef} className="w-full max-w-4xl" style={{ opacity: 0 }}>
          <p
            className="font-mono-label uppercase text-dim-parchment mb-5"
            style={{ fontSize: '10px', letterSpacing: '0.16em' }}
          >
            Signature Creations
          </p>

          <div className="relative overflow-hidden" style={{ borderRadius: '6px' }}>
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${currentDish * 100}%)` }}
            >
              {dishSlides.map((dish, i) => (
                <div
                  key={i}
                  className="w-full flex-shrink-0 flex flex-col sm:flex-row items-center gap-6 p-4"
                  style={{
                    backgroundColor: 'rgba(20, 20, 20, 0.7)',
                    backdropFilter: 'blur(12px)',
                    border: '1px solid rgba(245, 240, 232, 0.08)',
                  }}
                >
                  <div className="w-full sm:w-48 h-40 flex-shrink-0 overflow-hidden" style={{ borderRadius: '4px' }}>
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                  </div>
                  <div className="text-left">
                    <h3 className="text-parchment font-body mb-1" style={{ fontSize: '18px', fontWeight: 500 }}>
                      {dish.name}
                    </h3>
                    <span className="font-mono-label text-amber" style={{ fontSize: '13px', letterSpacing: '0.1em' }}>
                      {dish.price}
                    </span>
                    <a
                      href={orderUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block mt-3 text-coral font-body hover:underline transition-all"
                      style={{ fontSize: '12px', letterSpacing: '0.06em', textUnderlineOffset: '3px' }}
                    >
                      Add to Order →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dish dots indicator */}
          <div className="flex justify-center gap-2 mt-4">
            {dishSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => goToDish(i)}
                className="transition-all duration-300 rounded-full"
                style={{
                  width: i === currentDish ? '24px' : '8px',
                  height: '8px',
                  backgroundColor: i === currentDish ? '#F4A460' : 'rgba(245, 240, 232, 0.3)',
                  borderRadius: i === currentDish ? '4px' : '50%',
                }}
                aria-label={`Go to dish ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="mt-12 flex flex-col items-center gap-2 animate-bounce">
          <span className="font-mono-label text-dim-parchment uppercase" style={{ fontSize: '9px', letterSpacing: '0.2em' }}>
            Scroll
          </span>
          <div
            className="w-px bg-gradient-to-b from-amber to-transparent"
            style={{ height: '32px' }}
          />
        </div>
      </div>
    </section>
  )
}
