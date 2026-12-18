import { useState } from 'react'
import { contact, faqs } from '../content/site'
import { PlusIcon } from '../components/ui/Icons'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'

export function FAQ() {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]))

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })

  return (
    <section id="faq" aria-labelledby="faq-title" className="grain bg-cream py-24 md:py-32 lg:py-40">
      <div className="mx-auto grid max-w-[90rem] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              id="faq-title"
              eyebrow="FAQ"
              title={
                <>
                  Questions, <em className="text-rose">answered</em>
                </>
              }
            />
            <Reveal delay={120} className="mt-8 space-y-2 text-[0.95rem] text-taupe">
              <p>Can’t find what you’re looking for?</p>
              <p>
                Call{' '}
                <a
                  href={contact.phoneHref}
                  className="text-espresso underline decoration-champagne underline-offset-4 hover:decoration-espresso"
                >
                  {contact.phoneDisplay}
                </a>{' '}
                or email{' '}
                <a
                  href={`mailto:${contact.email}`}
                  className="break-all text-espresso underline decoration-champagne underline-offset-4 hover:decoration-espresso"
                >
                  {contact.email}
                </a>
              </p>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <ul className="border-t border-espresso/15">
            {faqs.map((f, i) => {
              const isOpen = open.has(i)
              return (
                <Reveal as="li" key={f.question} delay={i * 50} className="border-b border-espresso/15">
                  <h3 className="m-0">
                    <button
                      type="button"
                      id={`faq-q-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-a-${i}`}
                      onClick={() => toggle(i)}
                      className="group flex w-full items-center justify-between gap-6 py-6 text-left md:py-7"
                    >
                      <span className="font-serif text-[1.35rem] leading-snug text-espresso transition-colors group-hover:text-rose md:text-[1.6rem]">
                        {f.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-500 ease-[var(--ease-luxe)] ${
                          isOpen
                            ? 'rotate-45 border-espresso bg-espresso text-ivory'
                            : 'border-espresso/25 text-espresso'
                        }`}
                      >
                        <PlusIcon className="h-3 w-3" />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-a-${i}`}
                    role="region"
                    aria-labelledby={`faq-q-${i}`}
                    inert={!isOpen}
                    className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-luxe)] ${
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-2xl pr-12 pb-7 text-[0.98rem] leading-[1.8] text-taupe">{f.answer}</p>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
