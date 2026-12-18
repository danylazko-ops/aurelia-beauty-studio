import type { CSSProperties } from 'react'
import { hero, heroMeta } from '../content/site'
import { ButtonLink } from '../components/ui/Button'
import { ArrowIcon } from '../components/ui/Icons'
import { Picture } from '../components/ui/Picture'

const enter = (ms: number) => ({ '--enter-delay': `${ms}ms` }) as CSSProperties

/** Rotating circular text badge that links to the booking form */
function BookingBadge() {
  return (
    <a
      href="#booking"
      className="group absolute top-[14%] -left-14 z-20 hidden h-28 w-28 place-items-center rounded-full bg-ivory text-espresso shadow-[0_10px_40px_-12px_rgba(42,30,24,0.35)] transition-transform duration-700 ease-[var(--ease-luxe)] hover:scale-105 lg:grid xl:h-32 xl:w-32"
      aria-label="Book your moment · Aurelia studio"
    >
      <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full animate-spin-slow" aria-hidden="true">
        <defs>
          <path id="badge-circle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
        </defs>
        <text className="fill-taupe font-sans text-[9.4px] font-medium tracking-[0.32em] uppercase">
          <textPath href="#badge-circle" textLength="272" lengthAdjust="spacing">
            Book your moment · Aurelia studio ·
          </textPath>
        </text>
      </svg>
      <ArrowIcon className="h-4 w-6 -rotate-45 text-espresso transition-transform duration-500 group-hover:rotate-0" />
    </a>
  )
}

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden bg-ivory">
      {/* Soft beige colour block behind the imagery */}
      <div aria-hidden="true" className="absolute top-0 right-0 hidden h-[88%] w-[38%] bg-cream lg:block" />

      <div className="relative mx-auto grid max-w-[90rem] gap-16 px-5 pt-6 pb-16 sm:px-8 lg:min-h-[calc(100svh-7.5rem)] lg:grid-cols-12 lg:gap-8 lg:px-12 lg:pt-6 lg:pb-20">
        {/* Copy */}
        <div className="relative z-10 flex flex-col justify-center lg:col-span-6 lg:pr-6">
          <p className="eyebrow eyebrow-line hero-enter" style={enter(100)}>
            {hero.eyebrow}
          </p>

          <h1 id="hero-title" className="display-xl mt-8 text-espresso">
            {hero.headline.map((line, i) => (
              <span key={line} className="-mb-[0.1em] block overflow-hidden pb-[0.18em]">
                <span
                  className={`hero-enter block ${i === 1 ? 'pl-[0.6em] italic text-rose' : ''} ${i === 2 ? 'whitespace-nowrap' : ''}`}
                  style={enter(200 + i * 140)}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p className="lede hero-enter mt-8 max-w-md" style={enter(700)}>
            {hero.body}
          </p>

          <div className="hero-enter mt-10 flex flex-wrap items-center gap-x-8 gap-y-5" style={enter(850)}>
            <ButtonLink href={hero.primaryCta.href} arrow>
              {hero.primaryCta.label}
            </ButtonLink>
            <a
              href={hero.secondaryCta.href}
              className="link-underline text-[0.7rem] font-medium tracking-[0.22em] text-espresso uppercase"
            >
              {hero.secondaryCta.label}
            </a>
          </div>

          <dl className="hero-enter mt-14 flex gap-10 border-t border-linen/70 pt-6" style={enter(1000)}>
            {heroMeta.map((m) => (
              <div key={m.label}>
                <dt className="sr-only">{m.label}</dt>
                <dd>
                  <span className="block font-serif text-3xl font-light text-espresso lining-nums">{m.value}</span>
                  <span className="mt-1 block text-[0.65rem] tracking-[0.24em] text-taupe uppercase">{m.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Imagery */}
        <div className="relative order-first lg:order-none lg:col-span-6 lg:flex lg:items-center">
          <div className="relative mx-auto w-full max-w-[26rem] sm:max-w-[34rem] lg:mr-0 lg:ml-auto lg:max-w-none lg:pl-10 xl:pl-16">
            <BookingBadge />
            <div className="hero-enter relative overflow-hidden rounded-t-[999px] bg-sand" style={enter(150)}>
              <div className="aspect-square w-full sm:aspect-[4/5] sm:max-h-[78svh] lg:aspect-auto lg:h-[min(78svh,46rem)]">
                <Picture
                  image={hero.image}
                  priority
                  sizes="(min-width: 1440px) 640px, (min-width: 1024px) 44vw, 92vw"
                  className="hero-zoom"
                />
              </div>
            </div>

            {/* Overlapping detail image */}
            <div
              className="hero-enter absolute -bottom-8 -left-2 w-[32%] sm:w-[38%] bg-ivory p-2 shadow-[0_20px_50px_-20px_rgba(42,30,24,0.4)] sm:-left-8 lg:-bottom-10 lg:-left-6 xl:-left-10"
              style={enter(650)}
            >
              <div className="aspect-[4/5] overflow-hidden">
                <Picture image={hero.detailImage} sizes="(min-width: 1024px) 18vw, 36vw" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const marqueeWords = ['Hair', 'Skin', 'Nails', 'Brows', 'Lashes', 'Makeup', 'Wellbeing']

/** Slowly drifting line of disciplines between hero and introduction */
export function Marquee() {
  const row = (
    <ul className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14">
      {marqueeWords.map((w) => (
        <li key={w} className="flex items-center gap-10 sm:gap-14">
          <span className="font-serif text-3xl font-light whitespace-nowrap text-espresso italic sm:text-4xl">{w}</span>
          <span className="h-1.5 w-1.5 rotate-45 bg-champagne" />
        </li>
      ))}
    </ul>
  )
  return (
    <div aria-hidden="true" className="overflow-hidden border-y border-linen/60 bg-ivory py-6">
      <div className="flex w-max animate-marquee">
        {row}
        {row}
      </div>
    </div>
  )
}
