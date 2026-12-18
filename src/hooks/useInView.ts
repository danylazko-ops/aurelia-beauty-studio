import { useEffect, useRef, useState } from 'react'

/** Returns a ref and whether the element has entered the viewport (once by default). */
export function useInView<T extends Element>(options: IntersectionObserverInit & { once?: boolean } = {}) {
  const { once = true, threshold = 0.15, rootMargin = '0px 0px -8% 0px', root } = options
  const ref = useRef<T | null>(null)
  // Without IntersectionObserver support, show content immediately
  const [inView, setInView] = useState(() => typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setInView(false)
        }
      },
      { threshold, rootMargin, root },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [once, threshold, rootMargin, root])

  return { ref, inView }
}
