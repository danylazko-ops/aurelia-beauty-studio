import { offerImage, offers, type Offer } from '../content/site'
import { useBooking } from '../context/booking-context'
import { Button } from '../components/ui/Button'
import { ArrowIcon } from '../components/ui/Icons'
import { Picture } from '../components/ui/Picture'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'

function CodeChip({ code, tone = 'dark' }: { code: string; tone?: 'dark' | 'light' }) {
  return (
    <p className={`text-[0.65rem] tracking-[0.22em] uppercase ${tone === 'light' ? 'text-ivory/60' : 'text-taupe'}`}>
      Code{' '}
      <span
        className={`ml-1 border border-dashed px-2.5 py-1 font-medium ${
          tone === 'light' ? 'border-champagne/60 text-champagne-light' : 'border-champagne text-espresso'
        }`}
      >
        {code}
      </span>
    </p>
  )
}

export function Offers() {
  const { startBooking } = useBooking()
  const featured = offers.find((o) => o.featured) ?? offers[0]
  const others = offers.filter((o) => o !== featured)
  const claim = (o: Offer) => startBooking({ promoCode: o.code, service: o.serviceId })

  return (
    <section id="offers" aria-labelledby="offers-title" className="bg-ivory py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="offers-title"
          eyebrow="Special Offers"
          align="center"
          title={
            <>
              A little <em className="text-rose">extra</em>, with our compliments
            </>
          }
        />

        <div className="mt-16 grid gap-6 md:mt-20 lg:grid-cols-12 lg:gap-8">
          {/* Featured offer */}
          <Reveal className="lg:col-span-7">
            <article
              aria-labelledby={`offer-${featured.id}`}
              className="grid h-full bg-espresso text-ivory sm:grid-cols-2"
            >
              <div className="relative min-h-[18rem] overflow-hidden">
                <Picture image={offerImage} sizes="(min-width: 1024px) 28vw, (min-width: 640px) 46vw, 92vw" />
              </div>
              <div className="flex flex-col p-8 md:p-10">
                <p className="text-[0.68rem] font-medium tracking-[0.3em] text-champagne-light uppercase">
                  {featured.tag}
                </p>
                <p aria-hidden="true" className="mt-6 font-serif text-[5.5rem] leading-none font-light text-ivory">
                  {featured.detail}
                  <span className="ml-1 text-3xl text-champagne-light italic">off</span>
                </p>
                <h3 id={`offer-${featured.id}`} className="mt-4 text-[2rem] leading-tight font-light text-ivory">
                  {featured.title}
                </h3>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-ivory/65">{featured.description}</p>
                <div className="mt-6">
                  <CodeChip code={featured.code} tone="light" />
                </div>
                <div className="mt-auto pt-8">
                  <Button variant="champagne" arrow onClick={() => claim(featured)} className="w-full sm:w-auto">
                    Claim offer
                  </Button>
                  <p className="mt-4 text-xs leading-relaxed text-ivory/65">{featured.terms}</p>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Secondary offers */}
          <div className="grid gap-6 lg:col-span-5 lg:gap-8">
            {others.map((o, i) => (
              <Reveal key={o.id} delay={(i + 1) * 120}>
                <article
                  aria-labelledby={`offer-${o.id}`}
                  className="group flex h-full flex-col border border-linen bg-porcelain p-8 transition-colors duration-500 hover:border-champagne md:p-10"
                >
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <p className="text-[0.68rem] font-medium tracking-[0.3em] text-champagne-deep uppercase">
                        {o.tag}
                      </p>
                      <h3 id={`offer-${o.id}`} className="mt-3 text-[1.85rem] leading-tight font-light">
                        {o.title}
                      </h3>
                    </div>
                    <p aria-hidden="true" className="shrink-0 font-serif text-4xl font-light text-rose italic">
                      {o.detail}
                    </p>
                  </div>
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-taupe">{o.description}</p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
                    <CodeChip code={o.code} />
                    <button
                      type="button"
                      onClick={() => claim(o)}
                      className="link-underline text-[0.65rem] font-medium tracking-[0.22em] text-espresso uppercase"
                    >
                      Claim offer
                      <ArrowIcon className="h-2.5 w-3.5" />
                    </button>
                  </div>
                  <p className="mt-4 text-xs text-taupe">{o.terms}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
