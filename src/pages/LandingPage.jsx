import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { Navbar } from '../components/landing/Navbar';
import { HeroSection } from '../components/landing/HeroSection';
import { ImpactStats } from '../components/landing/ImpactStats';
import { ProblemSolution } from '../components/landing/ProblemSolution';
import { HowItWorks } from '../components/landing/HowItWorks';
import { RoleCards } from '../components/landing/RoleCards';
import { FeaturesSection } from '../components/landing/FeaturesSection';
import { TrustSection } from '../components/landing/TrustSection';
import { FAQSection } from '../components/landing/FAQSection';
import { CTASection } from '../components/landing/CTASection';
import { Footer } from '../components/landing/Footer';
import { RoleSelectionModal } from '../components/landing/RoleSelectionModal';
import { NAV_LINKS } from '../data/landingData';

/**
 * Primary Annsetu landing page integrating storytelling, interactive feature previews,
 * role-based entry points, and smooth section navigation.
 */
export function LandingPage() {
  const [activeSection, setActiveSection] = useState('home');
  const [roleModalOpen, setRoleModalOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    document.title = 'Annsetu — Surplus Food Redistribution Platform';
  }, []);

  // Track scroll position for Back-to-Top button visibility.
  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight active navigation link as sections enter the viewport.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const sectionIds = NAV_LINKS.map((link) => link.id);
    const observers = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new window.IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="min-h-screen bg-[#F8FAF5] text-[#1F2937]"
    >
      <Navbar
        activeSection={activeSection}
        onOpenRoleModal={() => setRoleModalOpen(true)}
      />

      <main>
        <HeroSection />
        <ImpactStats />
        <ProblemSolution />
        <HowItWorks />
        <RoleCards />
        <FeaturesSection />
        <TrustSection />
        <FAQSection />
        <CTASection />
      </main>

      <Footer />

      <RoleSelectionModal
        isOpen={roleModalOpen}
        onClose={() => setRoleModalOpen(false)}
      />

      {/* Back to Top Floating Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.85, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={scrollToTop}
            aria-label="Back to top"
            className="fixed bottom-6 right-6 z-30 flex h-12 w-12 items-center justify-center rounded-full border border-[#10B981]/30 bg-[#166534] text-white shadow-card transition-colors hover:bg-[#052E16] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2"
          >
            <ArrowUp className="h-5 w-5" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
