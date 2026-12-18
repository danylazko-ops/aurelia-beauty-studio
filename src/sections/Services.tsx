import { useState } from 'react'
import { services, type Service } from '../content/site'
import { useBooking } from '../context/booking-context'
import { ButtonLink } from '../components/ui/Button'
import { ArrowIcon, PlusIcon } from '../components/ui/Icons'
import { Picture } from '../components/ui/Picture'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'

function PriceList({ service }: { service: Service }) {
  const { startBooking } = useBooking()
  const hasAddOns = service.items.some((item) => item.addOn)
  return (
    <>
      <ul className="divide-y divide-linen/70 border-y border-linen/70">
        {service.items.map((item) => (
          <li key={item.id} className="group/item flex flex-wrap items-baseline gap-x-4 gap-y-1 py-4">
            <span className="basis-full font-serif text-[1.3rem] leading-snug text-espresso sm:basis-auto">
              {item.name}
            </span>
            <span
              aria-hidden="true"
              className="hidden min-w-6 flex-1 translate-y-[-0.3em] border-b border-dotted border-linen sm:block"
            />
            <span className="text-[0.72rem] tracking-[0.16em] text-taupe uppercase">{item.duration}</span>
            <span className="font-serif text-[1.3rem] text-espresso">{item.price}</span>
            {item.addOn ? (
              <span className="ml-auto text-[0.68rem] font-medium tracking-[0.22em] text-taupe uppercase sm:ml-2">
                Add-on
              </span>
            ) : (
              <button
                type="button"
                onClick={() => startBooking({ service: item.id })}
                className="ml-auto inline-flex min-h-6 items-center gap-2 text-[0.68rem] font-medium tracking-[0.22em] text-champagne-deep uppercase transition-colors hover:text-espresso sm:ml-2"
                aria-label={`Book ${item.name}`}
              >
                Book
                <ArrowIcon className="h-2.5 w-3.5 transition-transform group-hover/item:translate-x-0.5" />
              </button>
            )}
          </li>
        ))}
      </ul>
      {hasAddOns && (
        <p className="mt-4 text-sm text-taupe">
          Add-ons are enjoyed alongside a main treatment. Simply mention them in the notes when you book.
        </p>
      )}
    </>
  )
}

export function Services() {
  const [openId, setOpenId] = useState<string | null>(services[0].id)
  const [imageId, setImageId] = useState(services[0].id)

  const toggle = (id: string) => {
    setOpenId((cur) => (cur === id ? null : id))
    setImageId(id)
  }

  const shown = services.find((s) => s.id === imageId) ?? services[0]

  return (
    <section id="services" aria-labelledby="services-title" className="grain bg-cream py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="services-title"
            eyebrow="Services & Pricing"
            title={
              <>
                Treatments, <em className="text-rose">thoughtfully</em> tailored
              </>
            }
          />
          <Reveal delay={120} className="max-w-sm">
            <p className="text-[0.98rem] leading-relaxed text-taupe">
              Every service includes a personal consultation. Prices are a guide and may vary with hair length and
              specialist level.
            </p>
            <ButtonLink href="#booking" variant="outline" size="sm" arrow className="mt-6">
              Request a consultation
            </ButtonLink>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-16">
          {/* Accordion list */}
          <div className="lg:col-span-7">
            <ul className="border-t border-espresso/15">
              {services.map((service, i) => {
                const isOpen = openId === service.id
                const panelId = `service-panel-${service.id}`
                const buttonId = `service-button-${service.id}`
                return (
                  <Reveal as="li" key={service.id} delay={i * 70} className="border-b border-espresso/15">
                    <h3 className="m-0">
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggle(service.id)}
                        onMouseEnter={() => setImageId(service.id)}
                        onFocus={() => setImageId(service.id)}
                        className="group flex w-full items-center gap-5 py-7 text-left md:gap-8 md:py-8"
                      >
                        <span className="w-8 shrink-0 font-serif text-lg text-champagne-deep italic">0{i + 1}</span>
                        <span className="flex-1">
                          <span
                            className={`block font-serif text-[1.65rem] leading-tight font-light transition-colors duration-300 md:text-[2.35rem] ${
                              isOpen ? 'text-espresso' : 'text-cocoa group-hover:text-espresso'
                            }`}
                          >
                            {service.title}
                          </span>
                          <span className="mt-1.5 block text-sm text-taupe">{service.summary}</span>
                        </span>
                        <span className="hidden shrink-0 text-right sm:block">
                          <span className="block text-[0.68rem] tracking-[0.24em] text-taupe uppercase">From</span>
                          <span className="font-serif text-2xl text-espresso">{service.fromPrice}</span>
                        </span>
                        <span
                          className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all duration-500 ease-[var(--ease-luxe)] ${
                            isOpen
                              ? 'rotate-45 border-espresso bg-espresso text-ivory'
                              : 'border-espresso/25 text-espresso group-hover:border-espresso'
                          }`}
                          aria-hidden="true"
                        >
                          <PlusIcon className="h-3 w-3" />
                        </span>
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className={`grid transition-[grid-template-rows] duration-700 ease-[var(--ease-out-expo)] ${
                        isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                      }`}
                      inert={!isOpen}
                    >
                      <div className="overflow-hidden">
                        <div className="pb-10 md:pl-16">
                          <div className="mb-6 aspect-[16/10] overflow-hidden bg-sand lg:hidden">
                            <Picture image={service.image} sizes="92vw" />
                          </div>
                          <p className="max-w-xl text-[0.98rem] leading-[1.8] text-taupe">{service.description}</p>
                          <div className="mt-6">
                            <PriceList service={service} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                )
              })}
            </ul>
          </div>

          {/* Sticky crossfading image (desktop) */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                {services.map((s) => (
                  <div
                    key={s.id}
                    className={`absolute inset-0 transition-[opacity,transform] duration-1000 ease-[var(--ease-out-expo)] ${
                      s.id === imageId ? 'scale-100 opacity-100' : 'scale-[1.04] opacity-0'
                    }`}
                    aria-hidden={s.id !== imageId}
                  >
                    <Picture image={s.image} sizes="(min-width: 1440px) 520px, 36vw" />
                  </div>
                ))}
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-espresso/0 p-6">
                  <p className="bg-ivory/90 px-4 py-2.5 text-[0.68rem] font-medium tracking-[0.26em] text-espresso uppercase backdrop-blur-sm">
                    {shown.title}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
