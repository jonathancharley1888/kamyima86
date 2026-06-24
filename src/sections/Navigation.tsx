import { useEffect, useState, useRef } from 'react'

const navLinks = [
  { label: 'MENU', href: 'menu' },
  { label: 'EXPERIENCE', href: 'experience' },
  { label: 'REVIEWS', href: 'reviews' },
  { label: 'HOURS', href: 'hours' },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const lastScrollY = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 80)
      if (y > lastScrollY.current && y > 300) {
        setHidden(true)
      } else {
        setHidden(false)
      }
      lastScrollY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => {
    setMobileOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const orderUrl = 'https://order.mealkeyway.com/customer/release/index?mid=65307079786536493330706d382f6b644d7a393262673d3d'

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          height: '64px',
          backgroundColor: scrolled ? 'rgba(10, 10, 10, 0.95)' : 'rgba(10, 10, 10, 0.4)',
          backdropFilter: scrolled ? 'blur(12px)' : 'blur(4px)',
          transform: hidden && !mobileOpen ? 'translateY(-100%)' : 'translateY(0)',
        }}
      >
        <div className="mx-auto flex items-center justify-between h-full px-6 lg:px-12" style={{ maxWidth: '1400px' }}>
          {/* Wordmark */}
          <button
            onClick={() => scrollTo('hero')}
            className="font-mono-label text-parchment tracking-[0.16em] hover:text-amber transition-colors duration-300"
            style={{ fontSize: '11px' }}
          >
            KAMIYA 86
          </button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="text-parchment hover:text-amber transition-colors duration-300"
                style={{ fontSize: '13px', fontWeight: 500, letterSpacing: '0.08em' }}
              >
                {link.label}
              </button>
            ))}
            <a
              href={orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-4 px-6 py-2.5 text-[#0A0A0A] font-semibold transition-all duration-300 hover:scale-[1.03]"
              style={{
                backgroundColor: '#F4A460',
                fontSize: '12px',
                letterSpacing: '0.06em',
                borderRadius: '24px',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#F5B878')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#F4A460')}
            >
              ORDER ONLINE
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span
              className="block w-5 bg-parchment transition-all duration-300"
              style={{
                height: '2px',
                transform: mobileOpen ? 'rotate(45deg) translate(4px, 4px)' : 'none',
              }}
            />
            <span
              className="block w-5 bg-parchment transition-all duration-300"
              style={{ height: '2px', opacity: mobileOpen ? 0 : 1 }}
            />
            <span
              className="block w-5 bg-parchment transition-all duration-300"
              style={{
                height: '2px',
                transform: mobileOpen ? 'rotate(-45deg) translate(4px, -4px)' : 'none',
              }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-obsidian"
          style={{ paddingTop: '64px' }}
        >
          {navLinks.map((link, i) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className="text-parchment font-body hover:text-amber transition-colors"
              style={{
                fontSize: '18px',
                fontWeight: 500,
                letterSpacing: '0.08em',
                animationDelay: `${i * 100}ms`,
              }}
            >
              {link.label}
            </button>
          ))}
          <a
            href={orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 px-8 py-3 text-[#0A0A0A] font-semibold"
            style={{
              backgroundColor: '#F4A460',
              fontSize: '14px',
              letterSpacing: '0.04em',
              borderRadius: '24px',
            }}
          >
            ORDER ONLINE
          </a>
        </div>
      )}
    </>
  )
}
