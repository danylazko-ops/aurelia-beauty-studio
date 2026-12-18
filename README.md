# Aurelia Beauty Studio: premium salon website (demo)

A portfolio demo website for a fictional premium beauty salon and wellness studio.
Built with **React 19, TypeScript, Vite and Tailwind CSS v4**, with no runtime dependencies beyond React.

> **All brand details, prices, team members, contact details, offers and testimonials are fictional demo content.**
> The booking form and newsletter are demonstrations only: nothing is sent, stored or processed.

## Run locally

Requires Node.js 20.19+ (or 22.12+).

```bash
npm install
npm run dev        # development server at http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build at http://localhost:4173
```

## Project structure

```
index.html                     SEO title/description, Open Graph, Twitter card, JSON-LD, hero preload
public/
  images/                      Optimised WebP photography (800w + 1600w per image)
  og-image.jpg                 1200×630 social sharing image
  favicon.svg, *.png           Favicon, Apple touch icon, manifest icons
scripts/
  image-sources.json           Source photo IDs (Unsplash), aspect ratios and crop focus
  fetch-images.sh              Re-downloads, crops and converts all photos to WebP
src/
  content/site.ts              ← ALL text content: brand, services, prices, team, offers, FAQ, contact
  content/images.ts            ← Image manifest: file names, alt text, dimensions
  lib/booking.ts               Booking options, opening-hours-aware time slots, validation
  context/                     Booking context (pre-fills the form from any "Book" button)
  hooks/                       In-view reveal, scroll position, active nav section
  components/ui/               Button, Picture, Reveal, SectionHeading, Logo, Icons
  components/layout/           AnnouncementBar, Header (+ mobile menu), Footer, MobileBookBar
  sections/                    Hero, Intro, Services, Signature, Experts, Gallery,
                               Testimonials, Offers, FAQ, Booking, Contact
  index.css                    Design tokens (@theme), typography, form and motion utilities
```

## Customising for a real client

1. **Content**: edit `src/content/site.ts`. Every visible string, price, opening hour and contact detail lives there.
   Opening hours in `contact.bookingHours` drive the booking form's available time slots.
   Derived figures stay consistent automatically: each category's "From" price is the lowest non-add-on price,
   the team count follows `experts`, the treatment count follows the menu, and years open follow `brand.established`.
   Mark extras with `addOn: true`: they are listed with an "Add-on" label and are not bookable on their own.
   Offer codes typed into the booking form are checked against `offers`. Remove `contact.demoNote` once the
   details are real.
2. **Photography**: replace files in `public/images/` (keep the `-800.webp` / `-1600.webp` naming) and update alt text
   in `src/content/images.ts`. To use other stock photos, edit `scripts/image-sources.json` and run
   `bash scripts/fetch-images.sh` (needs ImageMagick).
3. **Design tokens**: colours and fonts are defined once in `@theme` in `src/index.css`. Text colours meet WCAG AA:
   use `rose` and `champagne` for large display text, lines and dark backgrounds, and `rose-deep` /
   `champagne-deep` for small text on light backgrounds.
4. **SEO**: replace `aurelia-studio.example` in `index.html` (canonical, Open Graph, JSON-LD) with the real domain,
   update the structured data, and regenerate `public/og-image.jpg`.
5. **Booking**: connect `onSubmit` in `src/sections/Booking.tsx` to a real booking system or form endpoint
   (e.g. the salon's booking software, or a serverless function), and remove the demo notices.
6. **Newsletter**: connect the footer form in `src/components/layout/Footer.tsx` to the client's email provider.
7. **Social links**: update the URLs in `socials` in `site.ts` (they currently point to platform home pages).

## Credits

Photography from [Unsplash](https://unsplash.com) under the Unsplash License (see `scripts/image-sources.json`).
Fonts: Cormorant Garamond and Jost, self-hosted via Fontsource (SIL Open Font License).
