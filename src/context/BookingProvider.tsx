import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { BookingContext, type BookingPrefill } from './booking-context'

export function BookingProvider({ children }: { children: ReactNode }) {
  const [prefill, setPrefill] = useState<BookingPrefill & { nonce: number }>({ nonce: 0 })

  const startBooking = useCallback((next: BookingPrefill = {}) => {
    setPrefill((prev) => ({ ...next, nonce: prev.nonce + 1 }))
    const target = document.getElementById('booking')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      // Move keyboard focus to the form heading once scrolling has started
      window.setTimeout(() => document.getElementById('booking-title')?.focus({ preventScroll: true }), 500)
    }
  }, [])

  const value = useMemo(() => ({ prefill, startBooking }), [prefill, startBooking])
  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
}
