import { useEffect, useState } from 'react'
import { ArrowIcon } from '../ui/Icons'

/** Slim sticky call-to-action on small screens, hidden near the top and around the booking form. */
export function MobileBookBar() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const booking = document.getElementById('booking')
      const footer = document.querySelector('footer')
      const vh = window.innerHeight
      const nearBooking = booking
        ? booking.getBoundingClientRect().top < vh && booking.getBoundingClientRect().bottom > 0
        : false
      const nearFooter = footer ? footer.getBoundingClientRect().top < vh : false
      setVisible(window.scrollY > vh * 0.8 && !nearBooking && !nearFooter)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 p-3 transition-transform duration-500 ease-[var(--ease-luxe)] sm:hidden ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
      aria-hidden={!visible}
      inert={!visible}
    >
      <a
        href="#booking"
        className="flex items-center justify-between bg-espresso px-6 py-4 text-[0.68rem] font-medium tracking-[0.24em] text-ivory uppercase shadow-[0_10px_30px_-10px_rgba(42,30,24,0.6)]"
      >
        Book an appointment
        <ArrowIcon className="h-3 w-4 text-champagne-light" />
      </a>
    </div>
  )
}
