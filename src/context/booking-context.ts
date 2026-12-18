import { createContext, useContext } from 'react'

export type BookingPrefill = {
  service?: string
  specialist?: string
  promoCode?: string
}

export type BookingContextValue = {
  prefill: BookingPrefill & { nonce: number }
  /** Pre-fills the booking form and smoothly scrolls to it. */
  startBooking: (prefill?: BookingPrefill) => void
}

export const BookingContext = createContext<BookingContextValue | null>(null)

export function useBooking() {
  const ctx = useContext(BookingContext)
  if (!ctx) throw new Error('useBooking must be used inside <BookingProvider>')
  return ctx
}
