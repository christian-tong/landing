import BackToTopButton from './components/layout/BackToTopButton'
import SiteFooter from './components/layout/SiteFooter'
import SiteHeader from './components/layout/SiteHeader'
import AboutSection from './sections/AboutSection'
import ContactSection from './sections/ContactSection'
import HeroSection from './sections/HeroSection'
import ProcessSection from './sections/ProcessSection'
import ServicesSection from './sections/ServicesSection'
import TrustSection from './sections/TrustSection'
import ValueSection from './sections/ValueSection'

function App() {
  return (
    <div className="relative bg-[var(--color-bg)] text-slate-100">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,_rgba(143,182,209,0.12),_transparent_64%)] blur-3xl" />
        <div className="absolute right-[-10rem] top-32 h-72 w-72 rounded-full bg-[var(--color-accent)]/6 blur-3xl" />
        <div className="circuit-grid absolute inset-x-0 top-0 h-[44rem] opacity-40" />
        <div className="particle-field absolute inset-0" />
      </div>

      <SiteHeader />

      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ValueSection />
        <TrustSection />
        <ProcessSection />
        <ContactSection />
      </main>

      <SiteFooter />
      <BackToTopButton />
    </div>
  )
}

export default App
