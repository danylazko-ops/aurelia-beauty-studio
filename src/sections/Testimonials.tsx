import { useState } from 'react'
import { testimonialImage, testimonials, testimonialsNotice } from '../content/site'
import { AlertIcon, ArrowIcon, ArrowLeftIcon } from '../components/ui/Icons'
import { Picture } from '../components/ui/Picture'
import { Reveal } from '../components/ui/Reveal'

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + testimonials.length) % testimonials.length)
  const t = testimonials[index]

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      aria-roledescription="carousel"
      className="overflow-hidden bg-blush-soft py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto grid max-w-[90rem] items-center gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        <Reveal className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <div className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] bg-sand">
            <Picture image={testimonialImage} sizes="(min-width: 1024px) 38vw, 90vw" />
          </div>
          <div
            aria-hidden="true"
            className="absolute -right-4 -bottom-6 -z-0 grid h-28 w-28 place-items-center rounded-full bg-espresso font-serif text-[5.5rem] leading-none text-champagne-light"
          >
            <span className="translate-y-5">“</span>
          </div>
        </Reveal>

        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal>
            <p className="eyebrow eyebrow-line">Client Experience</p>
            <h2 id="experience-title" className="display-md mt-6">
              Words from <em className="text-rose">our chair</em>
            </h2>
          </Reveal>

          <Reveal delay={120}>
            <figure
              key={index}
              className="hero-enter mt-12 min-h-[17rem] sm:min-h-[15rem]"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${testimonials.length}`}
              aria-live="polite"
            >
              <blockquote>
                <p className="font-serif text-[1.65rem] leading-[1.35] font-light text-espresso italic md:text-[2.1rem]">
                  “{t.quote}”
                </p>
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <span className="h-px w-10 bg-champagne" aria-hidden="true" />
                <span className="text-[0.7rem] font-medium tracking-[0.24em] text-espresso uppercase">{t.name}</span>
                <span className="text-sm text-taupe">· {t.treatment}</span>
              </figcaption>
            </figure>

            <div className="mt-10 flex items-center gap-6">
              <button
                type="button"
                onClick={() => go(-1)}
                className="grid h-12 w-12 place-items-center border border-espresso/25 text-espresso transition-colors duration-300 hover:border-espresso hover:bg-espresso hover:text-ivory"
                aria-label="Previous testimonial"
              >
                <ArrowLeftIcon className="h-3 w-4" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className="grid h-12 w-12 place-items-center border border-espresso/25 text-espresso transition-colors duration-300 hover:border-espresso hover:bg-espresso hover:text-ivory"
                aria-label="Next testimonial"
              >
                <ArrowIcon className="h-3 w-4" />
              </button>
              <div className="ml-2 flex items-center gap-1" role="group" aria-label="Choose testimonial">
                {testimonials.map((item, i) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Show testimonial ${i + 1}`}
                    aria-current={i === index ? 'true' : undefined}
                    className="group grid h-8 w-8 place-items-center"
                  >
                    <span
                      className={`block h-px transition-all duration-500 ${
                        i === index ? 'w-7 bg-espresso' : 'w-3 bg-espresso/30 group-hover:bg-espresso/60'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <p className="mt-10 flex items-start gap-2 text-xs leading-relaxed text-taupe">
              <AlertIcon className="mt-px h-3.5 w-3.5 shrink-0" />
              {testimonialsNotice}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
