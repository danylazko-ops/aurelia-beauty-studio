import { useState } from 'react'
import { contact, contactSection } from '../content/site'
import { ButtonLink } from '../components/ui/Button'
import { CheckIcon, ClockIcon, MailIcon, PhoneIcon, PinIcon } from '../components/ui/Icons'
import { Picture } from '../components/ui/Picture'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'

function CopyAddress() {
  const [copied, setCopied] = useState(false)
  const address = contact.addressLines.join(', ')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address)
    } catch {
      // Fallback for browsers without async clipboard permission
      const ta = document.createElement('textarea')
      ta.value = address
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2400)
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="link-underline mt-4 text-[0.68rem] font-medium tracking-[0.22em] text-espresso uppercase"
    >
      {copied ? (
        <>
          <CheckIcon className="h-3 w-3 text-champagne" /> Address copied
        </>
      ) : (
        'Copy address'
      )}
      <span className="sr-only" role="status">
        {copied ? 'Address copied to clipboard' : ''}
      </span>
    </button>
  )
}

export function Contact() {
  const blocks = [
    {
      icon: PinIcon,
      title: 'Visit',
      content: (
        <>
          <address className="not-italic">
            {contact.addressLines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </address>
          <CopyAddress />
        </>
      ),
    },
    {
      icon: PhoneIcon,
      title: 'Call',
      content: (
        <a href={contact.phoneHref} className="transition-colors hover:text-rose-deep">
          {contact.phoneDisplay}
        </a>
      ),
    },
    {
      icon: MailIcon,
      title: 'Email',
      content: (
        <a href={`mailto:${contact.email}`} className="break-all transition-colors hover:text-rose-deep">
          {contact.email}
        </a>
      ),
    },
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-cream py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              id="contact-title"
              eyebrow="Contact"
              title={
                <>
                  Find us in <em className="text-rose">Chelsea</em>
                </>
              }
              intro="A short walk from Sloane Square, tucked away on a quiet, tree-lined street. We would love to welcome you."
            />

            <div className="mt-12 grid gap-10 sm:grid-cols-2">
              {blocks.map(({ icon: Icon, title, content }, i) => (
                <Reveal key={title} delay={i * 80}>
                  <Icon className="h-6 w-6 text-champagne" />
                  <h3 className="mt-4 font-sans text-[0.65rem] font-medium tracking-[0.3em] text-taupe uppercase">
                    {title}
                  </h3>
                  <div className="mt-3 font-serif text-[1.3rem] leading-snug text-espresso">{content}</div>
                </Reveal>
              ))}
              <Reveal delay={240}>
                <ClockIcon className="h-6 w-6 text-champagne" />
                <h3 className="mt-4 font-sans text-[0.65rem] font-medium tracking-[0.3em] text-taupe uppercase">
                  Opening hours
                </h3>
                <dl className="mt-3 space-y-1.5 text-[0.92rem]">
                  {contact.hours.map((h) => (
                    <div key={h.day} className="flex justify-between gap-4">
                      <dt className="text-taupe">{h.day}</dt>
                      <dd className={h.time === 'Closed' ? 'text-taupe italic' : 'text-espresso'}>{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>

            <p className="mt-10 max-w-md border-l-2 border-champagne pl-4 text-sm leading-relaxed text-taupe">
              <span className="font-medium text-espresso">Demo website.</span> {contact.demoNote}
            </p>

            <Reveal delay={300} className="mt-10">
              <ButtonLink href="#booking" arrow>
                Book an appointment
              </ButtonLink>
            </Reveal>
          </div>

          <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
            <div className="img-zoom relative h-full min-h-[22rem] overflow-hidden bg-sand lg:min-h-[36rem]">
              <Picture image={contactSection.image} sizes="(min-width: 1024px) 46vw, 92vw" />
              <div className="absolute bottom-0 left-0 bg-ivory px-6 py-5">
                <p className="text-[0.68rem] tracking-[0.28em] text-taupe uppercase">The studio</p>
                <p className="mt-1 font-serif text-xl text-espresso">{contact.addressLines[0]}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
