import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useScrollAnimation<T extends HTMLElement>(
  animation: 'fadeUp' | 'fadeLeft' | 'fadeRight' | 'staggerFadeUp',
  options?: { delay?: number; duration?: number; stagger?: number }
) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const children = el.querySelectorAll('[data-animate]')
    const targets = children.length > 0 ? children : [el]

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    })

    const delay = options?.delay ?? 0
    const duration = options?.duration ?? 0.8
    const stagger = options?.stagger ?? 0.1

    switch (animation) {
      case 'fadeUp':
        gsap.set(targets, { opacity: 0, y: 40 })
        tl.to(targets, { opacity: 1, y: 0, duration, delay, ease: 'power3.out' })
        break
      case 'fadeLeft':
        gsap.set(targets, { opacity: 0, x: -40 })
        tl.to(targets, { opacity: 1, x: 0, duration, delay, ease: 'power3.out' })
        break
      case 'fadeRight':
        gsap.set(targets, { opacity: 0, x: 40 })
        tl.to(targets, { opacity: 1, x: 0, duration, delay, ease: 'power3.out' })
        break
      case 'staggerFadeUp':
        gsap.set(targets, { opacity: 0, y: 50 })
        tl.to(targets, { opacity: 1, y: 0, duration, stagger, delay, ease: 'power3.out' })
        break
    }

    return () => {
      tl.kill()
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === el) st.kill()
      })
    }
  }, [animation, options?.delay, options?.duration, options?.stagger])

  return ref
}
