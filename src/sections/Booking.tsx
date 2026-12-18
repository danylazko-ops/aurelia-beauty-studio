import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { booking, contact } from '../content/site'
import { useBooking } from '../context/booking-context'
import {
  emptyBooking,
  fieldOrder,
  findService,
  findSpecialist,
  formatLongDate,
  getTimeSlots,
  makeReference,
  maxBookingISO,
  serviceGroups,
  specialistOptions,
  todayISO,
  validateBooking,
  type BookingValues,
} from '../lib/booking'
import { Button } from '../components/ui/Button'
import { AlertIcon, CheckIcon } from '../components/ui/Icons'
import { Picture } from '../components/ui/Picture'
import { Reveal } from '../components/ui/Reveal'

type FieldProps = {
  id: string
  label: string
  required?: boolean
  error?: string
  hint?: string
  className?: string
  children: ReactNode
}

function Field({ id, label, required, error, hint, className = '', children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label}
        {required ? (
          <span className="ml-1 text-rose-deep" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="ml-2 tracking-[0.1em] normal-case text-taupe">(optional)</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-2 text-xs text-taupe">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="field-error">
          <AlertIcon className="h-3.5 w-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  )
}

type Confirmation = { reference: string; values: BookingValues }

export function Booking() {
  const { prefill } = useBooking()
  const [values, setValues] = useState<BookingValues>(emptyBooking)
  const [touched, setTouched] = useState<Partial<Record<keyof BookingValues, boolean>>>({})
  const [submitting, setSubmitting] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null)
  const confirmRef = useRef<HTMLHeadingElement>(null)

  const errors = useMemo(() => validateBooking(values), [values])
  const slots = useMemo(() => getTimeSlots(values.date), [values.date])
  const showError = (k: keyof BookingValues) => (touched[k] ? errors[k] : undefined)

  // Apply pre-fill requests from other sections (e.g. "Reserve this ritual").
  // Adjusting state during render when the request changes avoids an extra effect pass.
  const [appliedNonce, setAppliedNonce] = useState(0)
  if (prefill.nonce !== appliedNonce) {
    setAppliedNonce(prefill.nonce)
    setConfirmation(null)
    setValues((v) => ({
      ...v,
      service: prefill.service ?? v.service,
      specialist: prefill.specialist ?? v.specialist,
      promoCode: prefill.promoCode ?? v.promoCode,
    }))
  }

  useEffect(() => {
    if (confirmation) confirmRef.current?.focus()
  }, [confirmation])

  // The error summary is only shown while there are still errors to fix
  const hasErrors = Object.keys(errors).length > 0

  const set = <K extends keyof BookingValues>(key: K, value: BookingValues[K]) => {
    setValues((v) => {
      const next = { ...v, [key]: value }
      // Clear a time that is no longer offered on the newly selected date
      if (key === 'date' && next.time && !getTimeSlots(String(value)).includes(next.time)) next.time = ''
      return next
    })
  }
  const blur = (key: keyof BookingValues) => setTouched((t) => ({ ...t, [key]: true }))

  const a11y = (key: keyof BookingValues, hint = false) => {
    const err = showError(key)
    return {
      id: `booking-${key}`,
      name: key,
      'aria-invalid': Boolean(err),
      'aria-describedby': err ? `booking-${key}-error` : hint ? `booking-${key}-hint` : undefined,
      onBlur: () => blur(key),
    }
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setTouched(Object.fromEntries(fieldOrder.map((k) => [k, true])))
    const firstInvalid = fieldOrder.find((k) => errors[k])
    if (firstInvalid) {
      const count = Object.keys(errors).length
      setStatusMessage(`Please review the ${count} highlighted field${count > 1 ? 's' : ''}.`)
      document.getElementById(`booking-${firstInvalid}`)?.focus()
      return
    }
    setStatusMessage('')
    setSubmitting(true)
    // Demo only: simulate a short request, nothing is sent or stored.
    window.setTimeout(() => {
      setSubmitting(false)
      setConfirmation({ reference: makeReference(), values })
    }, 900)
  }

  const reset = () => {
    setValues(emptyBooking)
    setTouched({})
    setConfirmation(null)
    window.setTimeout(() => document.getElementById('booking-name')?.focus(), 50)
  }

  return (
    <section id="booking" aria-labelledby="booking-title" className="bg-ivory py-24 md:py-32 lg:py-40">
      <div className="mx-auto grid max-w-[90rem] grid-cols-[minmax(0,1fr)] gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
        {/* Intro column */}
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow eyebrow-line">{booking.eyebrow}</p>
            <h2 id="booking-title" tabIndex={-1} className="display-lg mt-6 focus:outline-none">
              Reserve your <em className="text-rose">moment</em>
            </h2>
            <p className="lede mt-6 max-w-md">{booking.body}</p>
          </Reveal>

          <Reveal delay={120} className="relative mt-12 hidden lg:block">
            <div className="aspect-[4/5] overflow-hidden bg-sand xl:aspect-[5/6]">
              <Picture image={booking.image} sizes="38vw" />
            </div>
            <div className="absolute right-0 -bottom-8 left-10 bg-porcelain p-8 shadow-[0_30px_60px_-30px_rgba(42,30,24,0.35)]">
              <p className="text-[0.68rem] font-medium tracking-[0.3em] text-champagne-deep uppercase">
                What to expect
              </p>
              <ul className="mt-5 space-y-3">
                {booking.expectations.map((x) => (
                  <li key={x} className="flex items-start gap-3 text-sm text-cocoa">
                    <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne" />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <ul className="mt-10 space-y-3 lg:hidden">
            {booking.expectations.map((x) => (
              <li key={x} className="flex items-start gap-3 text-sm text-cocoa">
                <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne" />
                {x}
              </li>
            ))}
          </ul>
        </div>

        {/* Form column */}
        <Reveal delay={80} className="lg:col-span-7">
          <div className="border border-linen/80 bg-porcelain p-6 sm:p-10 xl:p-14">
            <p className="flex items-start gap-3 border-l-2 border-champagne bg-blush-soft/60 px-4 py-3 text-[0.82rem] leading-relaxed text-cocoa">
              <AlertIcon className="mt-0.5 h-4 w-4 shrink-0 text-rose-deep" />
              <span>
                <strong className="font-medium">Demo booking form.</strong> {booking.demoNotice}
              </span>
            </p>

            {confirmation ? (
              <div className="hero-enter pt-12 pb-4" role="status">
                <span className="grid h-16 w-16 place-items-center rounded-full border border-champagne text-champagne">
                  <CheckIcon className="h-6 w-6" />
                </span>
                <p className="mt-8 inline-block border border-champagne px-3 py-1.5 text-[0.68rem] font-medium tracking-[0.24em] text-champagne-deep uppercase">
                  Demo confirmation · no appointment booked
                </p>
                <h3 ref={confirmRef} tabIndex={-1} className="display-md mt-6 focus:outline-none">
                  Thank you, {confirmation.values.name.trim().split(' ')[0]}.
                </h3>
                <p className="mt-4 max-w-lg text-[0.98rem] leading-relaxed text-taupe">
                  This is a preview of the confirmation a guest would see. Because this is a demo website, your request
                  has not been sent to anyone and no appointment has been created.
                </p>

                <dl className="mt-10 divide-y divide-linen/80 border-y border-linen/80">
                  {[
                    ['Sample reference', confirmation.reference],
                    [
                      'Treatment',
                      `${findService(confirmation.values.service)?.name ?? ''} · ${findService(confirmation.values.service)?.price ?? ''}`,
                    ],
                    ['Specialist', findSpecialist(confirmation.values.specialist)?.name ?? 'No preference'],
                    ['Date', formatLongDate(confirmation.values.date)],
                    ['Time', confirmation.values.time],
                    ...(confirmation.values.promoCode
                      ? [['Offer code', confirmation.values.promoCode.toUpperCase()]]
                      : []),
                  ].map(([k, v]) => (
                    <div key={k} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between">
                      <dt className="text-[0.68rem] tracking-[0.24em] text-taupe uppercase">{k}</dt>
                      <dd className="font-serif text-xl text-espresso">{v}</dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-6 text-xs text-taupe">
                  Demonstration only: nothing was sent or stored. To book a real appointment, contact the studio
                  directly once live details are in place.
                </p>
                <div className="mt-10 flex flex-wrap gap-4">
                  <Button onClick={reset} arrow>
                    Make another booking
                  </Button>
                  <a
                    href={contact.phoneHref}
                    className="link-underline self-center text-[0.65rem] font-medium tracking-[0.22em] text-espresso uppercase"
                  >
                    Or call the studio
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate aria-describedby="booking-required-note" className="pt-10">
                <div className="grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-9 sm:grid-cols-2">
                  <Field
                    id="booking-name"
                    label="Full name"
                    required
                    error={showError('name')}
                    className="sm:col-span-2"
                  >
                    <input
                      type="text"
                      autoComplete="name"
                      className="field-control"
                      placeholder="e.g. Charlotte Moreau"
                      value={values.name}
                      onChange={(e) => set('name', e.target.value)}
                      required
                      {...a11y('name')}
                    />
                  </Field>

                  <Field id="booking-email" label="Email" required error={showError('email')}>
                    <input
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      className="field-control"
                      placeholder="name@example.com"
                      value={values.email}
                      onChange={(e) => set('email', e.target.value)}
                      required
                      {...a11y('email')}
                    />
                  </Field>

                  <Field id="booking-phone" label="Phone" required error={showError('phone')}>
                    <input
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      className="field-control"
                      placeholder="+44 7700 900000"
                      value={values.phone}
                      onChange={(e) => set('phone', e.target.value)}
                      required
                      {...a11y('phone')}
                    />
                  </Field>

                  <Field
                    id="booking-service"
                    label="Treatment"
                    required
                    error={showError('service')}
                    className="sm:col-span-2"
                  >
                    <select
                      className="field-control field-select"
                      value={values.service}
                      onChange={(e) => set('service', e.target.value)}
                      required
                      {...a11y('service')}
                    >
                      <option value="" disabled>
                        Select a treatment
                      </option>
                      {serviceGroups.map((g) => (
                        <optgroup key={g.label} label={g.label}>
                          {g.options.map((o) => (
                            <option key={o.id} value={o.id}>
                              {o.label}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </Field>

                  <Field id="booking-specialist" label="Specialist" error={showError('specialist')}>
                    <select
                      className="field-control field-select"
                      value={values.specialist}
                      onChange={(e) => set('specialist', e.target.value)}
                      {...a11y('specialist')}
                    >
                      {specialistOptions.map((o) => (
                        <option key={o.id} value={o.id}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field id="booking-promoCode" label="Offer code" error={showError('promoCode')}>
                    <input
                      type="text"
                      autoComplete="off"
                      className="field-control uppercase placeholder:normal-case"
                      placeholder="e.g. WELCOME15"
                      value={values.promoCode}
                      onChange={(e) => set('promoCode', e.target.value)}
                      {...a11y('promoCode')}
                    />
                  </Field>

                  <Field
                    id="booking-date"
                    label="Preferred date"
                    required
                    error={showError('date')}
                    hint="Closed on Mondays"
                  >
                    <input
                      type="date"
                      className="field-control"
                      min={todayISO()}
                      max={maxBookingISO()}
                      value={values.date}
                      onChange={(e) => set('date', e.target.value)}
                      required
                      {...a11y('date', true)}
                    />
                  </Field>

                  <Field
                    id="booking-time"
                    label="Preferred time"
                    required
                    error={showError('time')}
                    hint={
                      values.date
                        ? slots.length
                          ? `${slots.length} times available`
                          : undefined
                        : 'Choose a date to see times'
                    }
                  >
                    <select
                      className="field-control field-select disabled:cursor-not-allowed disabled:opacity-50"
                      value={values.time}
                      onChange={(e) => set('time', e.target.value)}
                      disabled={!slots.length}
                      required
                      {...a11y('time', true)}
                    >
                      <option value="" disabled>
                        {slots.length ? 'Select a time' : values.date ? 'No times available' : 'Select a date first'}
                      </option>
                      {slots.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field
                    id="booking-notes"
                    label="Notes"
                    error={showError('notes')}
                    hint={`Anything we should know: allergies, inspiration, accessibility needs. ${values.notes.length}/500`}
                    className="sm:col-span-2"
                  >
                    <textarea
                      rows={3}
                      className="field-control resize-y"
                      placeholder="Tell us a little about what you would love…"
                      value={values.notes}
                      maxLength={600}
                      onChange={(e) => set('notes', e.target.value)}
                      {...a11y('notes', true)}
                    />
                  </Field>

                  <div className="sm:col-span-2">
                    <label htmlFor="booking-consent" className="group flex cursor-pointer items-start gap-4">
                      <span className="relative mt-0.5 grid h-5 w-5 shrink-0 place-items-center">
                        <input
                          type="checkbox"
                          className="peer absolute inset-0 h-5 w-5 cursor-pointer appearance-none border border-linen bg-transparent transition-colors checked:border-espresso checked:bg-espresso aria-[invalid=true]:border-rose-deep"
                          checked={values.consent}
                          onChange={(e) => set('consent', e.target.checked)}
                          required
                          {...a11y('consent')}
                        />
                        <CheckIcon className="pointer-events-none relative h-3 w-3 text-ivory opacity-0 peer-checked:opacity-100" />
                      </span>
                      <span className="text-sm leading-relaxed text-cocoa">
                        I’m happy for Aurelia to contact me about this appointment request.
                        <span className="ml-1 text-rose-deep" aria-hidden="true">
                          *
                        </span>
                      </span>
                    </label>
                    {showError('consent') && (
                      <p id="booking-consent-error" className="field-error pl-9">
                        <AlertIcon className="h-3.5 w-3.5 shrink-0" />
                        {showError('consent')}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-12 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <p id="booking-required-note" className="text-xs leading-relaxed text-taupe">
                    Fields marked <span className="text-rose-deep">*</span> are required.
                    <span className="block font-medium text-espresso">
                      Demo only: submitting will not book an appointment.
                    </span>
                  </p>
                  <Button type="submit" arrow disabled={submitting} className="w-full sm:w-auto">
                    {submitting ? 'Checking details…' : 'Request appointment'}
                  </Button>
                </div>
                <p role="status" aria-live="polite" className="mt-4 text-sm text-rose-deep empty:hidden">
                  {hasErrors ? statusMessage : ''}
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
