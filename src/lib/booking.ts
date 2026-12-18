import { contact, experts, offers, services, signatureTreatments } from '../content/site'

export type BookingValues = {
  name: string
  email: string
  phone: string
  service: string
  specialist: string
  date: string
  time: string
  promoCode: string
  notes: string
  consent: boolean
}

export type BookingErrors = Partial<Record<keyof BookingValues, string>>

export const emptyBooking: BookingValues = {
  name: '',
  email: '',
  phone: '',
  service: '',
  specialist: '',
  date: '',
  time: '',
  promoCode: '',
  notes: '',
  consent: false,
}

/** Field order, used to focus the first invalid field on submit */
export const fieldOrder: (keyof BookingValues)[] = [
  'name',
  'email',
  'phone',
  'service',
  'specialist',
  'date',
  'time',
  'promoCode',
  'notes',
  'consent',
]

/* ───────── Service options (grouped for <optgroup>) ───────── */
export type ServiceOption = { id: string; label: string; name: string; price: string }

export const serviceGroups: { label: string; options: ServiceOption[] }[] = [
  {
    label: 'Signature Treatments',
    options: signatureTreatments.map((t) => ({
      id: t.id,
      name: t.title,
      price: t.price,
      label: `${t.title} · ${t.duration} · ${t.price}`,
    })),
  },
  ...services.map((s) => ({
    label: s.title,
    // Add-ons are not bookable on their own: guests mention them in the notes field
    options: s.items
      .filter((i) => !i.addOn)
      .map((i) => ({
        id: i.id,
        name: i.name,
        price: i.price,
        label: `${i.name} · ${i.duration} · ${i.price}`,
      })),
  })),
  {
    label: 'Not sure yet?',
    options: [
      {
        id: 'consultation',
        name: 'Complimentary consultation',
        price: 'Free',
        label: 'Complimentary consultation · 20 min · Free',
      },
    ],
  },
]

export const findService = (id: string) => serviceGroups.flatMap((g) => g.options).find((o) => o.id === id)

export const specialistOptions = [
  { id: '', label: 'No preference' },
  ...experts.map((e) => ({ id: e.id, label: `${e.name} · ${e.role}` })),
]

export const findSpecialist = (id: string) => experts.find((e) => e.id === id)

/* ───────── Dates & time slots ───────── */
const pad = (n: number) => String(n).padStart(2, '0')
export const toISODate = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

/** Parses YYYY-MM-DD as a local date (not UTC) */
export const parseISODate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number)
  if (!y || !m || !d) return null
  const date = new Date(y, m - 1, d)
  return Number.isNaN(date.getTime()) ? null : date
}

export const todayISO = () => toISODate(new Date())
export const maxBookingISO = () => {
  const d = new Date()
  d.setMonth(d.getMonth() + 6)
  return toISODate(d)
}

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}
const fromMinutes = (mins: number) => `${pad(Math.floor(mins / 60))}:${pad(mins % 60)}`

/** 30-minute slots from opening until one hour before closing; excludes past times today. */
export function getTimeSlots(iso: string): string[] {
  const date = parseISODate(iso)
  if (!date) return []
  const hours = contact.bookingHours[date.getDay()]
  if (!hours) return []
  const slots: string[] = []
  const now = new Date()
  const isToday = toISODate(now) === iso
  const earliest = isToday ? now.getHours() * 60 + now.getMinutes() + 60 : 0
  for (let m = toMinutes(hours.open); m <= toMinutes(hours.close) - 60; m += 30) {
    if (m >= earliest) slots.push(fromMinutes(m))
  }
  return slots
}

export const formatLongDate = (iso: string) =>
  parseISODate(iso)?.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) ??
  iso

/* ───────── Validation ───────── */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateBooking(v: BookingValues): BookingErrors {
  const e: BookingErrors = {}

  if (!v.name.trim()) e.name = 'Please enter your full name.'
  else if (v.name.trim().length < 2) e.name = 'Your name looks a little short.'

  if (!v.email.trim()) e.email = 'Please enter your email address.'
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address, e.g. name@example.com.'

  const digits = v.phone.replace(/\D/g, '')
  if (!v.phone.trim()) e.phone = 'Please enter a phone number so we can confirm your visit.'
  else if (!/^[+()\d\s.-]+$/.test(v.phone) || digits.length < 7 || digits.length > 15)
    e.phone = 'Please enter a valid phone number.'

  if (!v.service) e.service = 'Please choose a treatment.'

  if (!v.date) e.date = 'Please choose a preferred date.'
  else {
    const d = parseISODate(v.date)
    if (!d) e.date = 'Please enter a valid date.'
    else if (v.date < todayISO()) e.date = 'Please choose a date in the future.'
    else if (v.date > maxBookingISO()) e.date = 'We take bookings up to six months ahead.'
    else if (!contact.bookingHours[d.getDay()]) e.date = 'The studio is closed on this day. Please choose another date.'
    else if (getTimeSlots(v.date).length === 0) e.date = 'No times remain on this date. Please choose another day.'
  }

  if (!v.time) e.time = v.date && !e.date ? 'Please choose a preferred time.' : 'Choose a date first, then a time.'
  else if (v.date && !getTimeSlots(v.date).includes(v.time)) e.time = 'This time is unavailable on the selected date.'

  if (v.notes.length > 500) e.notes = 'Please keep notes under 500 characters.'
  const code = v.promoCode.trim().toUpperCase()
  if (code && !offers.some((o) => o.code === code))
    e.promoCode = 'We don’t recognise this code. Please check it, or leave the field blank.'

  if (!v.consent) e.consent = 'Please confirm you are happy for us to contact you about this request.'

  return e
}

export const makeReference = () => `AUR-${Math.floor(1000 + Math.random() * 9000)}`
