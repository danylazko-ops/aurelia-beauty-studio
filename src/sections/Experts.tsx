import { experts } from '../content/site'
import { useBooking } from '../context/booking-context'
import { ArrowIcon } from '../components/ui/Icons'
import { Picture } from '../components/ui/Picture'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'

const offsets = ['', 'md:mt-24', 'md:mt-10']

export function Experts() {
  const { startBooking } = useBooking()

  return (
    <section id="experts" aria-labelledby="experts-title" className="bg-ivory py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="experts-title"
            eyebrow="Meet Our Experts"
            className="lg:col-span-7"
            title={
              <>
                The hands behind <em className="text-rose">every</em> detail
              </>
            }
          />
          <Reveal delay={120} className="lg:col-span-4 lg:col-start-9">
            <p className="text-[0.98rem] leading-relaxed text-taupe">
              A small, senior team who continue to train every season, so you always benefit from the most refined
              techniques and an eye for what suits you.
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-16 md:mt-24 md:grid-cols-3 md:gap-8 lg:gap-12">
          {experts.map((expert, i) => (
            <Reveal as="li" key={expert.id} delay={i * 120} className={offsets[i]}>
              <article aria-labelledby={`${expert.id}-name`} className="group">
                <div className="img-zoom relative aspect-[3/4] overflow-hidden bg-sand">
                  <Picture image={expert.image} sizes="(min-width: 768px) 30vw, 92vw" />
                  <div className="absolute inset-x-0 bottom-0 translate-y-2 bg-espresso/85 px-5 py-4 opacity-0 backdrop-blur-sm transition-all duration-500 ease-[var(--ease-luxe)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    <p className="text-[0.68rem] tracking-[0.26em] text-champagne-light uppercase">Specialises in</p>
                    <p className="mt-1 font-serif text-lg text-ivory">{expert.specialties.join(' · ')}</p>
                  </div>
                </div>
                <div className="mt-7 flex items-baseline justify-between gap-4">
                  <h3 id={`${expert.id}-name`} className="text-[2rem] leading-none font-light">
                    {expert.name}
                  </h3>
                  <span className="shrink-0 font-serif text-base text-champagne-deep italic">{expert.experience}</span>
                </div>
                <p className="mt-3 text-[0.65rem] font-medium tracking-[0.24em] text-taupe uppercase">{expert.role}</p>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-taupe">{expert.bio}</p>
                <button
                  type="button"
                  onClick={() => startBooking({ specialist: expert.id })}
                  className="link-underline mt-6 text-[0.65rem] font-medium tracking-[0.22em] text-espresso uppercase"
                >
                  Book with {expert.firstName}
                  <ArrowIcon className="h-2.5 w-3.5" />
                </button>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
