import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { brand, contact, navigation, socials } from '../../content/site'
import { useActiveSection, useScrolledPast } from '../../hooks/useScrollPosition'
import { ButtonLink } from '../ui/Button'
import { CloseIcon, SocialIcon } from '../ui/Icons'
import { Logo } from '../ui/Logo'

const sectionIds = navigation.map((item) => item.href.slice(1))

export function Header() {
  const scrolled = useScrolledPast(40)
  const active = useActiveSection(sectionIds)
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  const closeMenu = useCallback((restoreFocus = true) => {
    setMenuOpen(false)
    if (restoreFocus) toggleRef.current?.focus()
  }, [])

  // Lock body scroll, focus the first link, trap focus and close on Escape
  useEffect(() => {
    if (!menuOpen) return
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    const panel = panelRef.current
    const focusables = () => Array.from(panel?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [])
    window.setTimeout(() => focusables()[1]?.focus(), 50)

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu()
      if (e.key === 'Tab') {
        const items = focusables()
        if (!items.length) return
        const first = items[0]
        const last = items[items.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    // Close if the viewport grows to desktop size
    const mq = window.matchMedia('(min-width: 1280px)')
    const onMq = () => mq.matches && closeMenu(false)
    document.addEventListener('keydown', onKey)
    mq.addEventListener('change', onMq)
    return () => {
      document.body.style.overflow = overflow
      document.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onMq)
    }
  }, [menuOpen, closeMenu])

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
          scrolled ? 'bg-ivory/90 shadow-[0_1px_0_rgba(42,30,24,0.08)] backdrop-blur-md' : 'bg-ivory'
        }`}
      >
        <div
          className={`mx-auto flex max-w-[90rem] items-center justify-between gap-6 px-5 transition-[padding] duration-500 sm:px-8 lg:px-12 ${
            scrolled ? 'py-3' : 'py-5'
          }`}
        >
          <a href="#top" aria-label={`${brand.name}, back to top`} className="shrink-0">
            <Logo />
          </a>

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-8 2xl:gap-10">
              {navigation.map((item) => {
                const isActive = active === item.href.slice(1)
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      aria-current={isActive ? 'true' : undefined}
                      className={`group relative py-2 text-[0.7rem] font-medium tracking-[0.22em] uppercase transition-colors duration-300 ${
                        isActive ? 'text-espresso' : 'text-taupe hover:text-espresso'
                      }`}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-champagne transition-transform duration-500 ease-[var(--ease-luxe)] ${
                          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                      />
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden sm:block">
              <ButtonLink href="#booking" size="sm">
                Book an appointment
              </ButtonLink>
            </span>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="group flex h-11 w-11 flex-col items-end justify-center gap-[7px] xl:hidden"
            >
              <span className="sr-only">Open menu</span>
              <span className="block h-px w-7 bg-espresso transition-all duration-300 group-hover:w-5" />
              <span className="block h-px w-5 bg-espresso transition-all duration-300 group-hover:w-7" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / tablet menu: rendered outside <header> so the header's backdrop-filter
          does not become the containing block of this fixed overlay */}
      <div
        ref={panelRef}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!menuOpen}
        className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-espresso text-ivory xl:hidden"
      >
        <div className="flex items-center justify-between px-5 py-5 sm:px-8">
          <Logo tone="light" />
          <button
            type="button"
            onClick={() => closeMenu()}
            className="grid h-11 w-11 place-items-center text-ivory/80 transition-colors hover:text-ivory"
            aria-label="Close menu"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>
        <nav aria-label="Mobile" className="flex-1 px-5 pt-8 sm:px-8">
          <ul className="space-y-1">
            {navigation.map((item, i) => (
              <li
                key={item.href}
                className="hero-enter border-b border-ivory/10"
                style={{ '--enter-delay': `${80 + i * 60}ms` } as CSSProperties}
              >
                <a
                  href={item.href}
                  onClick={() => closeMenu(false)}
                  className="flex items-baseline justify-between py-4 font-serif text-[2.4rem] leading-none font-light transition-colors hover:text-champagne-light"
                >
                  {item.label}
                  <span className="font-sans text-[0.65rem] tracking-[0.3em] text-ivory/40">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-6 px-5 pt-10 pb-10 sm:px-8">
          <ButtonLink href="#booking" variant="champagne" arrow className="w-full" onClick={() => closeMenu(false)}>
            Book an appointment
          </ButtonLink>
          <div className="flex items-center justify-between text-sm text-ivory/70">
            <a href={contact.phoneHref} className="hover:text-ivory">
              {contact.phoneDisplay}
            </a>
            <ul className="flex gap-4">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.label} (opens in a new tab)`}
                    className="hover:text-ivory"
                  >
                    <SocialIcon name={s.icon} className="h-5 w-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}
