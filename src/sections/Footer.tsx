export default function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const orderUrl = 'https://order.mealkeyway.com/customer/release/index?mid=65307079786536493330706d382f6b644d7a393262673d3d'

  return (
    <footer
      className="relative bg-ink"
      style={{ zIndex: 1, padding: '64px 0 0' }}
    >
      <div className="mx-auto px-6 lg:px-12" style={{ maxWidth: '1200px' }}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Column 1 — Wordmark */}
          <div>
            <span className="font-mono-label text-parchment block mb-3" style={{ fontSize: '11px', letterSpacing: '0.16em' }}>
              KAMIYA 86
            </span>
            <p className="text-dim-parchment font-body" style={{ fontSize: '13px', lineHeight: 1.6 }}>
              The Perfect Blend of Japanese Izakaya and Sushi Bar
            </p>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <span className="font-mono-label text-muted-parchment uppercase block mb-4" style={{ fontSize: '10px', letterSpacing: '0.14em' }}>
              Quick Links
            </span>
            <div className="flex flex-col gap-3">
              <button onClick={() => scrollTo('menu')} className="text-left text-muted-parchment font-body hover:text-amber transition-colors duration-200" style={{ fontSize: '13px' }}>
                Menu
              </button>
              <button onClick={() => scrollTo('experience')} className="text-left text-muted-parchment font-body hover:text-amber transition-colors duration-200" style={{ fontSize: '13px' }}>
                Experience
              </button>
              <button onClick={() => scrollTo('reviews')} className="text-left text-muted-parchment font-body hover:text-amber transition-colors duration-200" style={{ fontSize: '13px' }}>
                Reviews
              </button>
              <button onClick={() => scrollTo('hours')} className="text-left text-muted-parchment font-body hover:text-amber transition-colors duration-200" style={{ fontSize: '13px' }}>
                Hours
              </button>
            </div>
          </div>

          {/* Column 3 — Connect */}
          <div>
            <span className="font-mono-label text-muted-parchment uppercase block mb-4" style={{ fontSize: '10px', letterSpacing: '0.14em' }}>
              Connect
            </span>
            <div className="flex flex-col gap-3">
              <a href="tel:904-853-6602" className="text-muted-parchment font-body hover:text-amber transition-colors duration-200" style={{ fontSize: '13px' }}>
                904-853-6602
              </a>
              <a
                href={orderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-parchment font-body hover:text-amber transition-colors duration-200"
                style={{ fontSize: '13px' }}
              >
                Order Online
              </a>
            </div>
          </div>

          {/* Column 4 — Social */}
          <div>
            <span className="font-mono-label text-muted-parchment uppercase block mb-4" style={{ fontSize: '10px', letterSpacing: '0.14em' }}>
              Social
            </span>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-muted-parchment hover:text-amber transition-colors duration-200"
                aria-label="Instagram"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="5" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="#"
                className="text-muted-parchment hover:text-amber transition-colors duration-200"
                aria-label="Facebook"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row justify-between items-center py-6 gap-3"
          style={{ borderTop: '1px solid rgba(245, 240, 232, 0.06)' }}
        >
          <span className="font-mono-label text-dim-parchment" style={{ fontSize: '10px', letterSpacing: '0.1em' }}>
            © 2026 KAMIYA 86. All rights reserved.
          </span>
          <div className="flex gap-4">
            <button className="font-mono-label text-dim-parchment hover:text-muted-parchment transition-colors" style={{ fontSize: '10px', letterSpacing: '0.1em' }}>
              Privacy Policy
            </button>
            <span className="text-dim-parchment">|</span>
            <button className="font-mono-label text-dim-parchment hover:text-muted-parchment transition-colors" style={{ fontSize: '10px', letterSpacing: '0.1em' }}>
              Accessibility
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
