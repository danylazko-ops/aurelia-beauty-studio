/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  AURELIA BEAUTY STUDIO: DEMO CONTENT
 *
 *  Every brand detail, price, contact detail, team member and testimonial in
 *  this file is FICTIONAL demo content. Replace it with the client's real
 *  information before launch. The UI reads exclusively from this file and
 *  from `images.ts`, so no component needs to change.
 * ─────────────────────────────────────────────────────────────────────────────
 */
import { images, type SiteImage } from './images'

export const brand = {
  name: 'Aurelia Beauty Studio',
  shortName: 'Aurelia',
  descriptor: 'Beauty Studio',
  tagline: 'Your beauty. Your moment. Your confidence.',
  established: '2014',
  location: 'Chelsea, London',
}

export const announcement = {
  message: 'New client welcome: enjoy 15% off your first treatment this season.',
  linkLabel: 'View offers',
  href: '#offers',
}

export const navigation = [
  { label: 'Services', href: '#services' },
  { label: 'Signature', href: '#signature' },
  { label: 'Experts', href: '#experts' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Offers', href: '#offers' },
  { label: 'Contact', href: '#contact' },
] as const

/* ───────────── Contact (sample details: 020 7946 0xxx is a reserved fictional range) ───────────── */
export const contact = {
  addressLines: ['27 Marlowe Street', 'Chelsea, London SW3 2LB'],
  phoneDisplay: '+44 20 7946 0321',
  phoneHref: 'tel:+442079460321',
  email: 'hello@aurelia-studio.example',
  hours: [
    { day: 'Monday', time: 'Closed' },
    { day: 'Tuesday – Friday', time: '9:00 – 20:00' },
    { day: 'Saturday', time: '9:00 – 18:00' },
    { day: 'Sunday', time: '10:00 – 16:00' },
  ],
  /** Opening hours used by the booking form. Day index: 0 = Sunday … 6 = Saturday. null = closed. */
  bookingHours: {
    0: { open: '10:00', close: '16:00' },
    1: null,
    2: { open: '09:00', close: '20:00' },
    3: { open: '09:00', close: '20:00' },
    4: { open: '09:00', close: '20:00' },
    5: { open: '09:00', close: '20:00' },
    6: { open: '09:00', close: '18:00' },
  } as Record<number, { open: string; close: string } | null>,
}

export const socials = [
  { label: 'Instagram', href: 'https://www.instagram.com/', icon: 'instagram' },
  { label: 'Facebook', href: 'https://www.facebook.com/', icon: 'facebook' },
  { label: 'Pinterest', href: 'https://www.pinterest.com/', icon: 'pinterest' },
  { label: 'TikTok', href: 'https://www.tiktok.com/', icon: 'tiktok' },
] as const

/* ───────────── Hero ───────────── */
export const hero = {
  eyebrow: 'Beauty & Wellness Studio · Chelsea',
  headline: ['Your beauty.', 'Your moment.', 'Your confidence.'],
  body: 'A quietly luxurious studio for hair, skin, nails and makeup, where every treatment begins with listening and ends with you feeling entirely yourself.',
  primaryCta: { label: 'Book an appointment', href: '#booking' },
  secondaryCta: { label: 'Explore services', href: '#services' },
  meta: [
    { value: 'Est. 2014', label: 'Independent studio' },
    { value: '40+', label: 'Tailored treatments' },
  ],
  image: images.heroMain,
  detailImage: images.heroDetail,
}

/* ───────────── Introduction ───────────── */
export const intro = {
  eyebrow: 'The Aurelia Experience',
  statement: 'A calm, considered space where expert hands, beautiful products and genuine care come together.',
  body: [
    'Aurelia was founded on a simple belief: that beauty should feel personal. Every visit begins with an unhurried consultation, so your treatment reflects your features, your routine and the way you want to feel when you leave.',
    'Our senior specialists work with refined, skin-kind formulations and techniques chosen for lasting results. No rushing, no upselling, just thoughtful work in a warm, light-filled studio.',
  ],
  signature: 'Isabelle Laurent, Founder',
  pillars: [
    {
      title: 'Personal consultation',
      text: 'Every appointment starts with a conversation about your goals, lifestyle and comfort.',
    },
    {
      title: 'Considered products',
      text: 'High-performance, cruelty-free formulations selected for results and skin health.',
    },
    {
      title: 'Unhurried time',
      text: 'Generous appointment windows so every detail receives the attention it deserves.',
    },
  ],
  stats: [
    { value: '12', suffix: 'yrs', label: 'Of studio craft' },
    { value: '6', suffix: '', label: 'Senior specialists' },
    { value: '40', suffix: '+', label: 'Bespoke treatments' },
  ],
  image: images.intro,
}

/* ───────────── Services & sample prices ───────────── */
export type ServiceItem = { id: string; name: string; duration: string; price: string }
export type Service = {
  id: string
  title: string
  summary: string
  description: string
  fromPrice: string
  image: SiteImage
  items: ServiceItem[]
}

export const services: Service[] = [
  {
    id: 'hair',
    title: 'Hair Styling & Colour',
    summary: 'Precision cuts, lived-in colour and glossy finishes.',
    description:
      'From soft, sun-kissed balayage to a sharp, modern cut, our stylists tailor every service to your hair texture, face shape and daily routine.',
    fromPrice: '£55',
    image: images.serviceHair,
    items: [
      { id: 'hair-cut', name: 'Signature Cut & Finish', duration: '60 min', price: '£85' },
      { id: 'hair-blowdry', name: 'Blow-Dry & Styling', duration: '45 min', price: '£55' },
      { id: 'hair-colour', name: 'Colour Refresh & Toner', duration: '90 min', price: '£120' },
      { id: 'hair-balayage', name: 'Balayage & Gloss', duration: '180 min', price: '£240' },
    ],
  },
  {
    id: 'facial',
    title: 'Facial Treatments',
    summary: 'Results-driven facials for calm, luminous skin.',
    description:
      'Advanced skin analysis, expert massage and targeted actives combine to restore radiance, hydration and balance, with visible results from the very first visit.',
    fromPrice: '£40',
    image: images.serviceFacial,
    items: [
      { id: 'facial-hydrating', name: 'Hydrating Renewal Facial', duration: '60 min', price: '£110' },
      { id: 'facial-radiance', name: 'Aurelia Radiance Facial', duration: '75 min', price: '£135' },
      { id: 'facial-sculpt', name: 'Sculpt & Lift Facial', duration: '90 min', price: '£160' },
      { id: 'facial-led', name: 'LED Glow Add-On', duration: '20 min', price: '£40' },
    ],
  },
  {
    id: 'nails',
    title: 'Manicure & Pedicure',
    summary: 'Immaculate, long-lasting hand and foot care.',
    description:
      'Meticulous cuticle work, nourishing rituals and a curated palette of polishes and gels, finished with a precision that lasts for weeks.',
    fromPrice: '£35',
    image: images.serviceNails,
    items: [
      { id: 'nails-classic', name: 'Classic Manicure', duration: '40 min', price: '£35' },
      { id: 'nails-gel', name: 'Luxe Gel Manicure', duration: '60 min', price: '£55' },
      { id: 'nails-pedicure', name: 'Spa Pedicure Ritual', duration: '75 min', price: '£65' },
      { id: 'nails-art', name: 'Nail Art Detailing', duration: '15–30 min', price: 'from £15' },
    ],
  },
  {
    id: 'brows-lashes',
    title: 'Eyebrow & Eyelash Treatments',
    summary: 'Defined brows and lifted lashes that frame your face.',
    description:
      'Brows mapped to your natural bone structure and lashes lifted for effortless definition. Subtle, polished and entirely you.',
    fromPrice: '£35',
    image: images.serviceBrows,
    items: [
      { id: 'brows-sculpt', name: 'Brow Sculpt & Shape', duration: '30 min', price: '£35' },
      { id: 'brows-lamination', name: 'Brow Lamination & Tint', duration: '45 min', price: '£65' },
      { id: 'lashes-lift', name: 'Lash Lift & Tint', duration: '60 min', price: '£70' },
      { id: 'brows-lashes-duo', name: 'Brow & Lash Duo', duration: '90 min', price: '£120' },
    ],
  },
  {
    id: 'makeup',
    title: 'Makeup & Special Occasions',
    summary: 'Camera-ready artistry for the days that matter.',
    description:
      'Luminous, long-wearing makeup for celebrations, events and weddings, designed around your features, outfit and the light you will be seen in.',
    fromPrice: '£75',
    image: images.serviceMakeup,
    items: [
      { id: 'makeup-lesson', name: 'Personal Makeup Lesson', duration: '60 min', price: '£75' },
      { id: 'makeup-event', name: 'Event Makeup', duration: '60 min', price: '£95' },
      { id: 'makeup-bridal-trial', name: 'Bridal Trial', duration: '90 min', price: '£150' },
      { id: 'makeup-wedding', name: 'Wedding Day Package', duration: 'Half day', price: 'from £380' },
    ],
  },
]

/* ───────────── Signature treatments ───────────── */
export type SignatureTreatment = {
  id: string
  label: string
  title: string
  description: string
  includes: string[]
  duration: string
  price: string
  image: SiteImage
}

export const signatureTreatments: SignatureTreatment[] = [
  {
    id: 'signature-golden-hour',
    label: 'Most loved',
    title: 'The Golden Hour Facial',
    description:
      'Our hero ritual for tired, dull skin. A layered treatment of enzyme exfoliation, lymphatic sculpting massage and a gold-infused serum mask that leaves skin lifted and lit from within.',
    includes: ['In-depth skin analysis', 'Sculpting facial massage', 'LED light therapy', 'Take-home ritual card'],
    duration: '90 min',
    price: '£185',
    image: images.signatureFacial,
  },
  {
    id: 'signature-gloss-ritual',
    label: 'Hair ritual',
    title: 'The Aurelia Gloss Ritual',
    description:
      'Bond-repair treatment, a bespoke colour gloss and a deeply relaxing scalp massage, finished with a long-lasting signature blow-dry for mirror-like shine.',
    includes: ['Bond-repair treatment', 'Custom colour gloss', 'Aromatic scalp massage', 'Signature blow-dry'],
    duration: '120 min',
    price: '£210',
    image: images.signatureHair,
  },
  {
    id: 'signature-bridal-edit',
    label: 'For the big day',
    title: 'The Bridal Edit',
    description:
      'A complete, calm journey to your wedding morning: a design consultation, a full hair and makeup trial, and our lead artists with you on the day.',
    includes: ['Design consultation', 'Hair & makeup trial', 'Wedding-day artistry', 'Touch-up kit'],
    duration: 'Tailored',
    price: 'from £520',
    image: images.signatureBridal,
  },
]

/* ───────────── Team ───────────── */
export type Expert = {
  id: string
  name: string
  firstName: string
  role: string
  experience: string
  specialties: string[]
  bio: string
  image: SiteImage
}

export const experts: Expert[] = [
  {
    id: 'isabelle',
    name: 'Isabelle Laurent',
    firstName: 'Isabelle',
    role: 'Founder & Creative Colour Director',
    experience: '14 years',
    specialties: ['Balayage', 'Editorial colour', 'Precision cutting'],
    bio: 'Trained in Paris and London, Isabelle is known for soft, luminous colour that grows out beautifully.',
    image: images.expertOne,
  },
  {
    id: 'sofia',
    name: 'Sofia Marchetti',
    firstName: 'Sofia',
    role: 'Lead Aesthetician',
    experience: '11 years',
    specialties: ['Advanced facials', 'Skin health', 'LED therapy'],
    bio: 'Sofia combines clinical skin knowledge with intuitive massage for calm, radiant, healthy skin.',
    image: images.expertTwo,
  },
  {
    id: 'amara',
    name: 'Amara Okafor',
    firstName: 'Amara',
    role: 'Senior Makeup & Brow Artist',
    experience: '9 years',
    specialties: ['Bridal makeup', 'Brow design', 'Lash lifts'],
    bio: 'Amara creates luminous, timeless looks and brows perfectly balanced to each face.',
    image: images.expertThree,
  },
]

/* ───────────── Gallery ───────────── */
export const gallery: SiteImage[] = [
  images.gallery1,
  images.gallery2,
  images.gallery3,
  images.gallery4,
  images.gallery5,
  images.gallery6,
  images.gallery7,
]

/* ───────────── Testimonials (ILLUSTRATIVE SAMPLES, not real client reviews) ───────────── */
export const testimonialsNotice =
  'Illustrative sample testimonials for demonstration purposes. Not real client reviews.'

export const testimonials = [
  {
    quote:
      'From the moment I walked in, I felt looked after. The consultation was so thorough, and my colour is exactly what I had imagined, only better.',
    name: 'Charlotte M.',
    treatment: 'Balayage & Gloss',
  },
  {
    quote:
      'The Golden Hour Facial is the most relaxing ninety minutes of my month. My skin has never looked so calm and bright.',
    name: 'Priya S.',
    treatment: 'The Golden Hour Facial',
  },
  {
    quote:
      'Amara did my wedding makeup and I still get compliments on the photos. Calm, kind, and incredibly talented.',
    name: 'Elena R.',
    treatment: 'The Bridal Edit',
  },
  {
    quote:
      'Beautiful studio, wonderful people and a manicure that genuinely lasts. It has become my little weekly ritual.',
    name: 'Hannah W.',
    treatment: 'Luxe Gel Manicure',
  },
]

/* ───────────── Special offers (sample terms) ───────────── */
export type Offer = {
  id: string
  tag: string
  title: string
  description: string
  detail: string
  terms: string
  code: string
  serviceId?: string
  featured?: boolean
}

export const offers: Offer[] = [
  {
    id: 'welcome',
    tag: 'New clients',
    title: 'A warm welcome for your first visit',
    description: 'Discover Aurelia with a generous welcome on any single treatment, including our signature rituals.',
    detail: '15%',
    terms: 'Valid for first-time clients on one treatment. Not combinable with other offers.',
    code: 'WELCOME15',
    featured: true,
  },
  {
    id: 'bridal',
    tag: 'Weddings',
    title: 'Complimentary bridal trial',
    description: 'Book The Bridal Edit for your wedding day and your hair & makeup trial is on us.',
    detail: 'Trial',
    terms: 'With a confirmed wedding-day booking for the bride.',
    code: 'BRIDALEDIT',
    serviceId: 'signature-bridal-edit',
  },
  {
    id: 'circle',
    tag: 'Membership',
    title: 'The Aurelia Circle',
    description: 'One facial and one blow-dry every month, plus 10% off all additional treatments.',
    detail: '£150/mo',
    terms: 'Minimum three-month membership. Sample pricing for demonstration.',
    code: 'CIRCLE',
    serviceId: 'facial-radiance',
  },
]

/* ───────────── FAQ ───────────── */
export const faqs = [
  {
    question: 'How do I book an appointment?',
    answer:
      'You can request an appointment using the booking form on this page, call the studio, or email us. We confirm every booking personally, usually within a few hours during opening times.',
  },
  {
    question: 'What is your cancellation policy?',
    answer:
      'We kindly ask for at least 24 hours’ notice to cancel or reschedule. Late cancellations and missed appointments may be charged at 50% of the treatment price.',
  },
  {
    question: 'Do I need a patch test before colour or tinting?',
    answer:
      'Yes. For hair colour, brow tints and lash tints, we require a quick patch test at least 48 hours before your appointment. It takes just a few minutes and can be arranged at any time during opening hours.',
  },
  {
    question: 'Which products do you use?',
    answer:
      'We work with professional, cruelty-free skincare and haircare brands selected for performance and skin-kindness. Your specialist will always talk you through the products used during your treatment.',
  },
  {
    question: 'Do you offer bridal and group bookings?',
    answer:
      'Absolutely. We create bespoke packages for brides, bridal parties and special events, both in the studio and on location. Get in touch and we will design a plan around your day.',
  },
  {
    question: 'Can I buy a gift card?',
    answer:
      'Gift cards are available for any amount or for a specific treatment, either in the studio or by phone. They are valid for twelve months from purchase.',
  },
  {
    question: 'When should I arrive for my appointment?',
    answer:
      'Please arrive five to ten minutes early so you can settle in, enjoy a drink and complete a short consultation card if it is your first visit.',
  },
]

/* ───────────── Booking ───────────── */
export const booking = {
  eyebrow: 'Appointments',
  title: 'Reserve your moment',
  body: 'Tell us what you would love and when suits you best. A member of our team will personally confirm your appointment.',
  demoNotice:
    'This is a demonstration form. Submissions are not sent, stored or processed, and no real appointment is created.',
  expectations: [
    'Personal confirmation within a few hours',
    'Complimentary consultation with every visit',
    'Flexible rescheduling with 24 hours’ notice',
  ],
  image: images.booking,
}

export const contactSection = {
  image: images.contact,
}

export const testimonialImage = images.testimonial
export const offerImage = images.offer
