import { useId, useState, type FormEvent } from 'react'
import { brand, contact, navigation, socials } from '../../content/site'
import { ArrowIcon, CheckIcon, SocialIcon } from '../ui/Icons'
import { Logo } from '../ui/Logo'

const YEAR = new Date().getFullYear()
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function Newsletter() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  const id = useId()

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return setError('Please enter your email address.')
    if (!EMAIL_RE.test(email.trim())) return setError('Please enter a valid email address.')
    setError('')
    setDone(true)
  }

  if (done) {
    return (
      <div role="status" className="flex items-start gap-3 border-t border-ivory/15 pt-5 text-ivory/80">
        <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
        <p className="text-sm leading-relaxed">
          Thank you. You’re on the list for seasonal rituals and studio news.
          <span className="mt-1 block text-xs text-ivory/65">Demo only: no email address was stored or sent.</span>
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-describedby={`${id}-note`}>
      <label htmlFor={`${id}-email`} className="sr-only">
        Email address
      </label>
      <div
        className={`flex items-center border-b transition-colors focus-within:border-ivory ${
          error ? 'border-blush' : 'border-ivory/30'
        }`}
      >
        <input
          id={`${id}-email`}
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (error) setError('')
          }}
          placeholder="Your email address"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className="w-full bg-transparent py-3 text-ivory placeholder:text-ivory/60 focus:outline-none"
        />
        <button
          type="submit"
          className="group flex shrink-0 items-center gap-2 py-3 pl-4 text-[0.65rem] font-medium tracking-[0.24em] text-champagne-light uppercase transition-colors hover:text-ivory"
        >
          Subscribe
          <ArrowIcon className="h-3 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-2 text-xs text-blush" role="alert">
          {error}
        </p>
      )}
      <p id={`${id}-note`} className="mt-3 text-xs text-ivory/65">
        Seasonal offers and studio news, no more than once a month. Unsubscribe anytime.
      </p>
    </form>
  )
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-espresso text-ivory" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="mx-auto max-w-[90rem] px-5 pt-20 pb-10 sm:px-8 lg:px-12 lg:pt-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Logo tone="light" />
            <p className="mt-8 max-w-sm font-serif text-[1.9rem] leading-[1.15] font-light text-ivory/90">
              Join the Aurelia journal for seasonal rituals and private offers.
            </p>
            <div className="mt-8 max-w-md">
              <Newsletter />
            </div>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2 lg:col-start-7">
            <p className="text-[0.65rem] font-medium tracking-[0.3em] text-champagne-light uppercase">Explore</p>
            <ul className="mt-6 space-y-3">
              {[...navigation, { label: 'FAQ', href: '#faq' }, { label: 'Book', href: '#booking' }].map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-sm text-ivory/70 transition-colors hover:text-ivory">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <p className="text-[0.65rem] font-medium tracking-[0.3em] text-champagne-light uppercase">Visit</p>
            <address className="mt-6 space-y-3 text-sm text-ivory/70 not-italic">
              <p>
                {contact.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
              <p>
                <a href={contact.phoneHref} className="transition-colors hover:text-ivory">
                  {contact.phoneDisplay}
                </a>
              </p>
              <p>
                <a href={`mailto:${contact.email}`} className="break-all transition-colors hover:text-ivory">
                  {contact.email}
                </a>
              </p>
            </address>
            <p className="mt-4 text-xs leading-relaxed text-ivory/60">{contact.demoNote}</p>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[0.65rem] font-medium tracking-[0.3em] text-champagne-light uppercase">Hours</p>
            <dl className="mt-6 space-y-3 text-sm">
              {contact.hours.map((h) => (
                <div key={h.day}>
                  <dt className="text-ivory/60">{h.day}</dt>
                  <dd className="text-ivory/80">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Oversized wordmark */}
        <p
          aria-hidden="true"
          className="mt-20 font-serif text-[clamp(4.5rem,19vw,17rem)] leading-[0.8] font-light tracking-[0.06em] text-ivory/[0.07] select-none lg:mt-24"
        >
          AURELIA
        </p>

        <div className="mt-8 flex flex-col gap-6 border-t border-ivory/10 pt-8 text-xs text-ivory/60 md:flex-row md:items-center md:justify-between">
          <p>
            © {YEAR} {brand.name}. Demo website: brand, prices and details are fictional.
          </p>
          <ul className="flex items-center gap-5">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.label} (opens in a new tab)`}
                  className="grid h-10 w-10 place-items-center border border-ivory/15 text-ivory/70 transition-colors duration-300 hover:border-champagne hover:text-champagne-light"
                >
                  <SocialIcon name={s.icon} className="h-[18px] w-[18px]" />
                </a>
              </li>
            ))}
          </ul>
          <a href="#top" className="group inline-flex items-center gap-2 tracking-[0.2em] uppercase hover:text-ivory">
            Back to top
            <ArrowIcon className="h-3 w-4 -rotate-90 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
