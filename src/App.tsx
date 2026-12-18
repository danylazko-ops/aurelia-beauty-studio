import { AnnouncementBar } from './components/layout/AnnouncementBar'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { MobileBookBar } from './components/layout/MobileBookBar'
import { BookingProvider } from './context/BookingProvider'
import { Booking } from './sections/Booking'
import { Contact } from './sections/Contact'
import { Experts } from './sections/Experts'
import { FAQ } from './sections/FAQ'
import { Gallery } from './sections/Gallery'
import { Hero, Marquee } from './sections/Hero'
import { Intro } from './sections/Intro'
import { Offers } from './sections/Offers'
import { Services } from './sections/Services'
import { Signature } from './sections/Signature'
import { Testimonials } from './sections/Testimonials'

export default function App() {
  return (
    <BookingProvider>
      <a
        href="#main"
        className="sr-only z-[60] bg-espresso px-5 py-3 text-sm text-ivory focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <AnnouncementBar />
      <Header />
      <main id="main">
        <Hero />
        <Marquee />
        <Intro />
        <Services />
        <Signature />
        <Experts />
        <Gallery />
        <Testimonials />
        <Offers />
        <FAQ />
        <Booking />
        <Contact />
      </main>
      <Footer />
      <MobileBookBar />
    </BookingProvider>
  )
}
