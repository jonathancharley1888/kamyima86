import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export default function FloatingLogo() {
  const logoRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      // Show after scrolling past 80% of viewport
      const shouldShow = window.scrollY > window.innerHeight * 0.7
      setVisible(shouldShow)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const el = logoRef.current
    if (!el) return

    if (visible) {
      gsap.to(el, {
        opacity: 1,
        scale: 1,
        duration: 0.5,
        ease: 'power3.out',
      })
    } else {
      gsap.to(el, {
        opacity: 0,
        scale: 0.8,
        duration: 0.3,
        ease: 'power2.in',
      })
    }
  }, [visible])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div
      ref={logoRef}
      onClick={scrollToTop}
      className="fixed cursor-pointer transition-shadow duration-300 hover:shadow-2xl"
      style={{
        bottom: '24px',
        right: '24px',
        zIndex: 60,
        width: '64px',
        height: '64px',
        opacity: 0,
        scale: '0.8',
        borderRadius: '50%',
        overflow: 'hidden',
        border: '2px solid rgba(244, 164, 96, 0.3)',
        boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
        backgroundColor: 'rgba(10, 10, 10, 0.85)',
        backdropFilter: 'blur(8px)',
      }}
      title="Back to top"
    >
      <img
        src="/images/kamiya86-logo.png"
        alt="Kamiya 86"
        className="w-full h-full object-contain p-1"
      />
    </div>
  )
}
