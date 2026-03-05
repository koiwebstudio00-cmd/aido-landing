// ─── AIDO Landing Page ──────────────────────────────────────────
// Orchestrator file — all logic lives in modular components.
// ─────────────────────────────────────────────────────────────────

import { useState, useCallback } from 'react';
import { Logo } from './components/ui';
import Preloader from './components/ui/Preloader';
import { Navbar, Footer } from './components/layout';
import { MouseSpotlight, NoiseTexture } from './components/ui/BackgroundEffects';
import {
  Hero,
  PainPoints,
  Features,
  Comparison,
  PlatformPreview,
  HowItWorks,
  Benefits,
  Pricing,
  CTA,
} from './components/sections';

// ─── Constants ──────────────────────────────────────────────────
const WHATSAPP_URL = 'https://wa.me/5493813360714';

const NAV_LINKS = [
  { name: 'Cómo funciona', href: '#como-funciona' },
  { name: 'Beneficios', href: '#beneficios' },
  { name: 'Planes', href: '#planes' },
];

const FOOTER_LINKS = [
  { name: 'Cómo funciona', href: '#como-funciona' },
  { name: 'Beneficios', href: '#beneficios' },
  { name: 'Planes', href: '#planes' },
  { name: 'Contacto', href: WHATSAPP_URL },
];

// ─── App ────────────────────────────────────────────────────────
export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handlePreloaderComplete = useCallback(() => {
    setIsLoading(false);
    // Unlock Lenis smooth scroll
    const lenis = (window as any).__lenis;
    if (lenis) {
      lenis.start();
      // Scroll to top to ensure clean entry
      lenis.scrollTo(0, { immediate: true });
    }
  }, []);

  return (
    <>
      {/* Preloader */}
      {isLoading && <Preloader onComplete={handlePreloaderComplete} />}

      {/* Site Content */}
      <div className="min-h-screen font-sans text-navy selection:bg-blue-primary/20 relative w-full bg-[#F5F5F2] overflow-clip">
        {/* Global interactive background effects */}
        <NoiseTexture />
        <MouseSpotlight />

        {/* Navigation */}
        <Navbar
          logo={<Logo />}
          links={NAV_LINKS}
          ctaLabel="Conocé AIDO"
          ctaHref={WHATSAPP_URL}
        />

        {/* Page Sections */}
        <main>
          <Hero ctaHref={WHATSAPP_URL} />
          <PainPoints />
          <Features />
          <Comparison />
          <PlatformPreview />
          <HowItWorks />
          <Benefits />
          <Pricing />
          <CTA />
        </main>

        {/* Footer */}
        <Footer
          logo={<Logo />}
          links={FOOTER_LINKS}
          ctaHref={WHATSAPP_URL}
        />
      </div>
    </>
  );
}
