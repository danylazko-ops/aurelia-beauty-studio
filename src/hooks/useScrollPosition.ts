import { useEffect, useState } from 'react'

/** True once the page has been scrolled past `offset` pixels. */
export function useScrolledPast(offset = 24) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [offset])
  return scrolled
}

/**
 * Tracks which page section (any `section[id]`) is in the middle of the viewport.
 * Every section is observed, not just the ones in the navigation, so the active
 * nav link clears when the visitor scrolls into a section that has no nav entry.
 */
export function useActiveSection() {
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('section[id]'))
    if (!els.length || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  return active
}
