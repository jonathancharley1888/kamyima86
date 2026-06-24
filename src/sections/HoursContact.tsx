import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MapPin, Phone } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const orderUrl = 'https://order.mealkeyway.com/customer/release/index?mid=65307079786536493330706d382f6b644d7a393262673d3d'

export default function HoursContact() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const cols = el.querySelectorAll('.hours-col')
    gsap.set(cols, { opacity: 0, y: 30 })

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: 'top 75%',
        toggleActions: 'play none none none',
      },
    })
    tl.to(cols, { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' })

    return () => { tl.kill() }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="hours"
      className="relative"
      style={{
        zIndex: 1,
        padding: '120px 0',
        background: 'linear-gradient(180deg, #0A0A0A 0%, #1A1A2E 100%)',
      }}
    >
      <div className="mx-auto px-6 lg:px-12" style={{ maxWidth: '1200px' }}>
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Left column — hours & location */}
          <div className="hours-col lg:w-1/2">
            <span className="font-mono-label text-muted-parchment uppercase block mb-4" style={{ fontSize: '11px', letterSpacing: '0.16em' }}>
              VISIT US
            </span>
            <h2
              className="font-heading text-parchment mb-8"
              style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 400, letterSpacing: '0.01em', lineHeight: 1.2 }}
            >
              Hours & Location
            </h2>

            {/* Hours */}
            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-baseline">
                <span className="font-mono-label text-dim-parchment uppercase" style={{ fontSize: '11px', letterSpacing: '0.12em' }}>
                  Monday – Thursday
                </span>
                <span className="text-parchment font-body" style={{ fontSize: '14px' }}>
                  11am–2:30pm &nbsp;|&nbsp; 4:30pm–9:30pm
                </span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="font-mono-label text-dim-parchment uppercase" style={{ fontSize: '11px', letterSpacing: '0.12em' }}>
                  Friday – Saturday
                </span>
                <span className="text-parchment font-body" style={{ fontSize: '14px' }}>
                  11am–2:30pm &nbsp;|&nbsp; 4:30pm–10:30pm
                </span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="font-mono-label text-dim-parchment uppercase" style={{ fontSize: '11px', letterSpacing: '0.12em' }}>
                  Sunday
                </span>
                <span className="text-parchment font-body" style={{ fontSize: '14px' }}>
                  3pm–9:30pm
                </span>
              </div>
            </div>

            {/* Divider */}
            <div className="mb-8" style={{ height: '1px', backgroundColor: 'rgba(245, 240, 232, 0.06)' }} />

            {/* Address */}
            <div className="flex items-start gap-3 mb-4">
              <MapPin size={18} className="text-amber flex-shrink-0 mt-0.5" />
              <span className="text-muted-parchment font-body" style={{ fontSize: '15px', lineHeight: 1.75 }}>
                1286 3rd Street South<br />
                Jacksonville Beach, FL 32250
              </span>
            </div>

            {/* Phone */}
            <a href="tel:904-853-6602" className="flex items-center gap-3 group">
              <Phone size={18} className="text-amber flex-shrink-0" />
              <span
                className="font-heading text-amber transition-colors duration-300 group-hover:text-[#F5B878]"
                style={{ fontSize: 'clamp(28px, 3vw, 40px)', fontWeight: 300 }}
              >
                904-853-6602
              </span>
            </a>
          </div>

          {/* Right column — CTA card */}
          <div className="hours-col lg:w-1/2">
            <div
              className="bg-charcoal p-12 h-full flex flex-col justify-center"
              style={{ border: '1px solid rgba(245, 240, 232, 0.06)', borderRadius: '2px' }}
            >
              <h2
                className="font-heading text-parchment mb-4"
                style={{ fontSize: 'clamp(28px, 3vw, 40px)', fontWeight: 400, letterSpacing: '0.01em', lineHeight: 1.2 }}
              >
                Order Online
              </h2>
              <p className="text-muted-parchment font-body mb-8" style={{ fontSize: '15px', lineHeight: 1.75 }}>
                Enjoy Kamiya 86 at home. Pickup available.
              </p>
              <a
                href={orderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center py-4 text-[#0A0A0A] font-semibold transition-all duration-300 mb-4"
                style={{
                  backgroundColor: '#F4A460',
                  fontSize: '13px',
                  letterSpacing: '0.08em',
                  fontFamily: "'Inter', sans-serif",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#F5B878')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#F4A460')}
              >
                ORDER NOW
              </a>
              <a
                href={orderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-coral font-body transition-all duration-300 hover:underline"
                style={{ fontSize: '13px', fontWeight: 500, letterSpacing: '0.08em', textUnderlineOffset: '4px' }}
              >
                View Full Menu →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
