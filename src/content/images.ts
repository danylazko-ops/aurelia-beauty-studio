/**
 * Image manifest.
 *
 * Every photo is stored locally in /public/images as optimised WebP in two
 * widths (`-800.webp` and `-1600.webp`). The source photos, their Unsplash
 * pages and photographers are listed in /scripts/image-sources.json, and
 * /scripts/fetch-images.sh rebuilds every file in this folder.
 *
 * To use the client's own photography: replace the files (keeping the names)
 * or point `file` to new ones, then update `alt` and the dimensions.
 */
export type SiteImage = {
  /** File stem inside /public/images (without size suffix or extension) */
  file: string
  alt: string
  /** Intrinsic dimensions of the large (1600w) variant, used to prevent layout shift */
  width: number
  height: number
  /** Optional CSS object-position for art direction */
  position?: string
}

const img = (file: string, alt: string, ratio: [number, number], position?: string): SiteImage => ({
  file,
  alt,
  width: 1600,
  height: Math.round((1600 * ratio[1]) / ratio[0]),
  position,
})

const base = `${import.meta.env.BASE_URL}images/`

export const imageSrc = (image: SiteImage, size: 800 | 1600 = 1600) => `${base}${image.file}-${size}.webp`
export const imageSrcSet = (image: SiteImage) =>
  `${base}${image.file}-800.webp 800w, ${base}${image.file}-1600.webp 1600w`

export const images = {
  heroMain: img(
    'hero-main',
    'Portrait of a woman with luminous skin and a sleek top knot against a soft blush background',
    [4, 5],
  ),
  heroDetail: img('hero-detail', 'Serums and skin tint bottles resting on soft white linen', [4, 5]),
  intro: img('intro-studio', 'Warm, light-filled salon interior with leather styling chairs', [4, 5]),

  serviceHair: img('service-hair', 'Stylist blow-drying a client’s hair in the salon', [4, 5]),
  serviceFacial: img('service-facial', 'Client relaxing in a hydrating facial mask', [4, 5]),
  serviceNails: img('service-nails', 'Elegant nude manicure resting on a soft white throw', [4, 5]),
  serviceBrows: img('service-brows', 'Client with eyes closed during a precise eyebrow shaping treatment', [4, 5]),
  serviceMakeup: img('service-makeup', 'Close-up of soft winged liner, defined lashes and a rosy lip', [4, 5]),

  signatureFacial: img('signature-facial', 'Aesthetician applying a golden clay mask with a brush', [4, 5]),
  signatureHair: img('signature-hair', 'Woman running her hands through long, glossy caramel waves', [4, 5]),
  signatureBridal: img('signature-bridal', 'Stylist pinning soft curls into a romantic bridal updo', [4, 5]),

  expertOne: img('expert-isabelle', 'Portrait of Isabelle Laurent, Founder and Creative Colour Director', [3, 4]),
  expertTwo: img('expert-sofia', 'Portrait of Sofia Marchetti, Lead Aesthetician', [3, 4]),
  expertThree: img('expert-amara', 'Portrait of Amara Okafor, Senior Makeup and Brow Artist', [3, 4]),

  gallery1: img('gallery-1', 'Light-filled salon with styling chairs beneath tall windows', [4, 5]),
  gallery2: img('gallery-2', 'Stylist creating a smooth blow-dry with a round brush', [4, 5]),
  gallery3: img('gallery-3', 'Makeup artist holding an eyeshadow palette in soft neutral tones', [4, 5]),
  gallery4: img('gallery-4', 'Lilac, white and shimmer manicure on a cosy knit', [1, 1]),
  gallery5: img('gallery-5', 'Professional makeup brushes gathered on the vanity', [4, 5]),
  gallery6: img('gallery-6', 'Makeup flat lay with brushes, lipsticks and bronzer on warm beige', [1, 1]),
  gallery7: img('gallery-7', 'Hot stone massage with orchids in a calm treatment room', [4, 3]),

  testimonial: img('testimonial', 'Woman in profile with eyes closed, looking calm and refreshed', [3, 4]),
  offer: img('offer', 'Facial oil and eucalyptus leaves on a wooden tray', [4, 5]),
  booking: img('booking', 'Rose quartz facial roller, gua sha stone and facial oil', [3, 4]),
  contact: img('contact', 'Bright, modern salon interior with styling stations and round mirrors', [4, 3]),
} satisfies Record<string, SiteImage>
