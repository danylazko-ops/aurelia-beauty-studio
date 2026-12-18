# Aurelia Beauty Studio: QA report

Audit of the demo website before client presentation. All brand, people, prices and contact details are
fictional demo content.

## Summary

| Area                         | Result                                                                  |
| ---------------------------- | ----------------------------------------------------------------------- |
| Production build             | Passes (`tsc -b` and `vite build`, no errors or warnings)               |
| Lint / formatting            | oxlint: 0 issues. Prettier: all files formatted                         |
| Automated interaction tests  | 54 / 54 pass (two consecutive runs), plus 42 / 42 under a `/demo/` path |
| Console                      | No errors or warnings at 1440px and 390px (production build)            |
| Accessibility (axe-core 4.x) | 1 remaining item, exempt decorative text (was 39 items over 3 rules)    |
| Horizontal overflow          | None at 320, 360, 375, 390, 768, 834, 1024, 1280, 1440 and 1920px       |
| Images                       | 25 photos × 2 sizes, icons, manifest and OG image all present           |

## 1. Pricing consistency

**Found and fixed**

- **Facial Treatments showed "From £40"**, which was the price of the LED Glow _add-on_, not a facial. It now shows
  **From £110**, the Hydrating Renewal Facial.
- **Nail Art (from £15) was cheaper than the "From £35" nails price.** Nail Art is now labelled as an add-on.
- **Both add-ons are now marked in the data** (`addOn: true`). On the page they show an "Add-on" label instead of a Book
  button, with a note to mention them in booking notes. They are no longer offered as standalone bookings in the form.
- **"From" prices are now calculated from the menu** (the lowest main-treatment price), so they can't drift again.
- **The bridal offer duplicated what The Bridal Edit already includes.** The offer promised a "complimentary hair &
  makeup trial", but the trial is already part of the package. The offer is now a complimentary pre-wedding Hydrating
  Renewal Facial (code BRIDALEDIT unchanged).
- **The Bridal Edit (from £520) cost less than its makeup-only parts.** The Bridal Makeup Trial (£150) plus Wedding Day
  Makeup (from £380) come to £530, yet the package also includes hair. It is now **from £650**. The two makeup menu
  items were renamed "Bridal Makeup Trial" and "Wedding Day Makeup" to make clear they are makeup only.
- **The Aurelia Circle membership didn't say which facial it covered.** It now reads "One Aurelia Radiance Facial and
  one Blow-Dry & Styling every month (£190 at menu prices)", which is consistent with the £150/month price.
- **Checked and consistent:** the 15% welcome offer matches the announcement bar. Signature prices sit above the
  comparable menu treatments. Booking dropdown labels come from the same data as the menu.

## 2. Team and studio statistics

**Found and fixed**

- **The intro claimed "6 Senior specialists" but only 3 experts are presented.** It now shows **3**, taken from the
  `experts` list.
- **"40+ treatments" appeared in the hero and intro, but the menu lists 20 treatments** across five categories, plus 3
  signature experiences. Both places now show **20+ Tailored treatments**; the 20 is counted from the menu
  automatically.
- **Years open** ("12 yrs") is now calculated from `brand.established` (2014), so it stays correct next year.
- **Manicure & Pedicure had no specialist among the three experts.** Sofia's role is now "Lead Aesthetician & Nail
  Specialist", so every category has a named specialist.
- The statistics now use lining numerals, so "3" and "20+" sit on the same baseline.

## 3. Images

- Checked every entry in `src/content/images.ts`: 25 images, each with `-800.webp` and `-1600.webp` versions in both
  `public/images/` and `dist/images/`. No missing or unused files.
- Checked every asset path in `dist/index.html` (favicons, manifest, hero preload, JS, CSS) and the manifest icons.
- No broken images in the browser at any tested width. All visible images load; lazy images load as they are scrolled
  into view.
- No broken paths were found. All paths are relative, so the site also works from a sub-folder (verified under
  `/demo/`).

## 4. Responsiveness

- **Tested widths:** 320, 360, 375, 390, 768, 834, 1024, 1280, 1440 and 1920px. Each was checked for overflow, image
  loading and runtime errors, and screenshots were reviewed for hero, intro, services, offers, contact, booking and
  footer at desktop and mobile.
- **Fixed:** at 320px the booking section was 18px wider than the screen. The native date field forced a minimum
  width on the grid column; the column now uses `minmax(0, 1fr)`.

## 5. Navigation, buttons, FAQ and forms

**Automated checks (all pass)**

- **Links and navigation:** every in-page anchor resolves and there are no empty links. Nav links smooth-scroll to
  their section.
- **Interactive components:**
  - Service accordion (one open at a time).
  - FAQ open and close.
  - Testimonial carousel.
  - Gallery lightbox: opens, arrow keys navigate, Escape closes, focus returns to the tile.
  - Mobile menu: opens, closes on Escape, a link closes the menu and navigates, page scroll is unlocked again.
  - Sticky mobile book bar.
  - Announcement dismiss.
- **Booking pre-fill:** "Reserve this ritual", "Claim offer" and "Book with …" pre-fill the form.
- **Booking validation:**
  - Required fields, with focus moved to the first error.
  - Email format.
  - Studio closed on Mondays.
  - Saturday time slots (09:00–17:00).
  - Confirmation summary, and reset to an empty form.
- **Newsletter:** empty and valid states.
- **Fixed:** the active nav link stayed highlighted after scrolling into a section with no nav entry (e.g. "Contact"
  stayed underlined while reading the intro). Every section is now tracked, and the highlight clears outside nav
  sections.
- **Added:** offer codes are now checked against the site's offers. Unknown codes show an error; valid codes are
  accepted in any letter case.

## 6. Demo labelling

- **Booking form:**
  - The existing notice at the top of the form stays.
  - New line next to the submit button: "Demo only: submitting will not book an appointment."
- **Booking confirmation:**
  - Now opens with a "Demo confirmation · no appointment booked" label.
  - Explains that nothing was sent and no appointment was created.
  - The reference is labelled "Sample reference".
- **Contact section and footer:** both now state "Sample details for demonstration only. This studio, its address,
  phone number and email are fictional." The phone number uses Ofcom's reserved drama range and the email uses the
  reserved `.example` domain.

## 7. Typography, spacing and accessibility

- **Colour contrast (37 axe failures at desktop, 31 on mobile → 0).** The palette keeps its look; tones were deepened
  just enough to pass WCAG AA:
  - **rose `#b88676` → `#9e6a5c`:** for large italic accents, at 3:1 or better.
  - **New `rose-deep` `#80523f`:** for small text such as errors and required marks, at 4.5:1 or better.
  - **New `champagne-deep` `#735831`:** for champagne-toned small text on light backgrounds. Champagne itself is kept
    for lines, buttons and dark sections.
  - **taupe `#77655a` → `#665549`:** used for secondary text.
  - **Transparency:** faded ivory text on dark backgrounds was raised to 60–70% opacity, and the scrolled header is
    more opaque.
- **Accessible names:** the logo link and the hero "Book your moment" badge now include their visible text, which
  fixes the axe label-content-name-mismatch rule.
- **Small text:** labels sized 0.6–0.62rem were raised to 0.68rem. Price-row Book buttons now have a 24px minimum
  height.
- **Remaining axe item:** the oversized "AURELIA" watermark in the footer. It is purely decorative and already
  `aria-hidden`, so it is exempt from WCAG 1.4.3 and was left unchanged.

## 8. Console and components

No console errors, warnings or page errors in the production build at any tested width, and no broken components.

## 9. Production build

`npm run build` completes cleanly: TypeScript passes and Vite builds in about 0.3s. The JS bundle is 302 kB (91 kB
gzipped) and the CSS is 56 kB (11 kB gzipped).

## Not done / needs the client or a real deployment

- **Real domain:** canonical, Open Graph and JSON-LD use the placeholder `https://www.aurelia-studio.example/`. Social
  previews will not show the OG image until the real domain is set (see README).
- **JSON-LD:** it describes the fictional salon to search engines. For a public demo, consider removing it or adding
  `noindex`.
- **Booking and newsletter are front-end only by design:** nothing is sent. Connecting them to a booking system or
  email provider is a launch task.
- **No real-device testing.** Testing was done in headless Chromium only, with no Safari/iOS or Firefox runs. Native
  date and select controls will look slightly different on each platform.
- **No Lighthouse or performance audit** was run in this pass.
- **Not covered by axe:** screen-reader testing with VoiceOver or NVDA was not performed.
- **Tap targets:** some text links ("Book with …", "Claim offer") are 16px tall. They meet WCAG 2.2 target size
  through the spacing exception, not the 24px size rule.
- **Mobile "From" prices:** below 640px the "From" price is hidden in the collapsed service headers (an existing design
  choice). Prices appear once a category is opened.
- **Photography and copy are demo content.** Images are Unsplash photos (credited in the README), and testimonials are
  marked as illustrative.
