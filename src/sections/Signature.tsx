import { signatureTreatments } from '../content/site'
import { useBooking } from '../context/booking-context'
import { Button } from '../components/ui/Button'
import { CheckIcon, ClockIcon } from '../components/ui/Icons'
import { Picture } from '../components/ui/Picture'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'

const numerals = ['I', 'II', 'III']

export function Signature() {
  const { startBooking } = useBooking()

  return (
    <section
      id="signature"
      aria-labelledby="signature-title"
      className="relative overflow-hidden bg-espresso py-24 text-ivory md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="signature-title"
          tone="light"
          align="center"
          eyebrow="Signature Treatments"
          title={
            <>
              Rituals created <em className="text-champagne-light">only</em> at Aurelia
            </>
          }
          intro="Our most-requested experiences: longer, deeper and designed to leave you visibly transformed and genuinely rested."
        />

        <div className="mt-20 space-y-24 md:mt-28 lg:space-y-36">
          {signatureTreatments.map((t, i) => {
            const reversed = i % 2 === 1
            return (
              <article
                key={t.id}
                aria-labelledby={`${t.id}-title`}
                className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12"
              >
                <Reveal className={`relative lg:col-span-6 ${reversed ? 'lg:order-2 lg:col-start-7' : ''}`}>
                  <div className="img-zoom relative aspect-[4/5] overflow-hidden bg-cocoa sm:aspect-[5/5] lg:aspect-[4/5] lg:max-h-[42rem]">
                    <Picture image={t.image} sizes="(min-width: 1024px) 46vw, 92vw" />
                  </div>
                  <span className="absolute top-5 left-5 bg-ivory px-4 py-2 text-[0.68rem] font-medium tracking-[0.26em] text-espresso uppercase">
                    {t.label}
                  </span>
                </Reveal>

                <Reveal
                  delay={120}
                  className={`lg:col-span-5 ${reversed ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-8'}`}
                >
                  <span
                    aria-hidden="true"
                    className="block font-serif text-[5.5rem] leading-none font-light text-transparent italic md:text-[7rem]"
                    style={{ WebkitTextStroke: '1px var(--color-champagne)' }}
                  >
                    {numerals[i]}
                  </span>
                  <h3 id={`${t.id}-title`} className="display-md mt-4 text-ivory">
                    {t.title}
                  </h3>
                  <p className="mt-6 text-[0.98rem] leading-[1.85] text-ivory/65">{t.description}</p>

                  <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                    {t.includes.map((inc) => (
                      <li key={inc} className="flex items-center gap-3 text-sm text-ivory/80">
                        <CheckIcon className="h-3.5 w-3.5 shrink-0 text-champagne" />
                        {inc}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6 border-t border-ivory/15 pt-8">
                    <div className="flex items-center gap-8">
                      <p className="flex items-center gap-2 text-sm text-ivory/70">
                        <ClockIcon className="h-4 w-4 text-champagne" />
                        {t.duration}
                      </p>
                      <p className="font-serif text-3xl text-ivory">{t.price}</p>
                    </div>
                    <Button variant="champagne" arrow onClick={() => startBooking({ service: t.id })}>
                      Reserve this ritual
                    </Button>
                  </div>
                </Reveal>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
