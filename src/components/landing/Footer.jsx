import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Info } from 'lucide-react';
import { AnnsetuLogo } from '../auth/AnnsetuLogo';
import { ROUTES } from '../../constants/routes';

const PLACEHOLDER_MODALS = {
  contact: {
    badge: 'Contact Placeholder',
    title: 'Contact & Institutional Partnerships',
    body: 'Official Annsetu institutional onboarding and partnership contact channels will be published here once deployment details are finalised. No live support email or phone line is active in this preview.',
  },
  privacy: {
    badge: 'Policy Placeholder',
    title: 'Privacy Policy Notice',
    body: 'Annsetu is committed to protecting kitchen and NGO partner information. A formal Privacy Policy governing account credentials, pickup logs, and impact metrics will be published prior to production launch.',
  },
  terms: {
    badge: 'Terms Placeholder',
    title: 'Terms of Service Notice',
    body: 'Formal Terms of Service outlining participating kitchen responsibilities, NGO pickup guidelines, and platform usage terms will be provided upon full deployment.',
  },
};

/**
 * Multi-column footer with smooth section links, auth routes, and honest
 * placeholder modals for Contact, Privacy Policy, and Terms of Service.
 */
export function Footer() {
  const [modalKey, setModalKey] = useState(null);

  useEffect(() => {
    if (!modalKey) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setModalKey(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalKey]);

  const scrollToSection = (event, id) => {
    event.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activeModal = modalKey ? PLACEHOLDER_MODALS[modalKey] : null;

  return (
    <footer
      id="contact"
      className="border-t border-white/10 bg-[#052E16] text-emerald-100"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: ANNSETU */}
          <div className="lg:col-span-4">
            <AnnsetuLogo variant="light" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-emerald-100/80">
              Bridging surplus food and community needs through technology.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs text-emerald-200/90">
              <Info className="h-3.5 w-3.5 shrink-0 text-[#EAB308]" aria-hidden="true" />
              <span>Contact details &amp; policies: Placeholder preview</span>
            </div>
          </div>

          {/* Column 2: Platform */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="#home"
                  onClick={(e) => scrollToSection(e, 'home')}
                  className="text-emerald-100/80 transition-colors hover:text-white focus:outline-none focus-visible:underline"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  onClick={(e) => scrollToSection(e, 'how-it-works')}
                  className="text-emerald-100/80 transition-colors hover:text-white focus:outline-none focus-visible:underline"
                >
                  How It Works
                </a>
              </li>
              <li>
                <a
                  href="#features"
                  onClick={(e) => scrollToSection(e, 'features')}
                  className="text-emerald-100/80 transition-colors hover:text-white focus:outline-none focus-visible:underline"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  href="#impact"
                  onClick={(e) => scrollToSection(e, 'impact')}
                  className="text-emerald-100/80 transition-colors hover:text-white focus:outline-none focus-visible:underline"
                >
                  Our Impact
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Get Involved */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Get Involved
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to={`${ROUTES.LOGIN}?role=kitchen`}
                  className="text-emerald-100/80 transition-colors hover:text-white focus:outline-none focus-visible:underline"
                >
                  For Kitchens
                </Link>
              </li>
              <li>
                <Link
                  to={`${ROUTES.LOGIN}?role=ngo`}
                  className="text-emerald-100/80 transition-colors hover:text-white focus:outline-none focus-visible:underline"
                >
                  For NGOs
                </Link>
              </li>
              <li>
                <Link
                  to={ROUTES.LOGIN}
                  className="text-emerald-100/80 transition-colors hover:text-white focus:outline-none focus-visible:underline"
                >
                  Sign In
                </Link>
              </li>
              <li>
                <Link
                  to={ROUTES.REGISTER}
                  className="text-emerald-100/80 transition-colors hover:text-white focus:outline-none focus-visible:underline"
                >
                  Register
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Support */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Support
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="#faq"
                  onClick={(e) => scrollToSection(e, 'faq')}
                  className="text-emerald-100/80 transition-colors hover:text-white focus:outline-none focus-visible:underline"
                >
                  FAQs
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setModalKey('contact')}
                  className="text-emerald-100/80 transition-colors hover:text-white focus:outline-none focus-visible:underline"
                >
                  Contact
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setModalKey('privacy')}
                  className="text-emerald-100/80 transition-colors hover:text-white focus:outline-none focus-visible:underline"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setModalKey('terms')}
                  className="text-emerald-100/80 transition-colors hover:text-white focus:outline-none focus-visible:underline"
                >
                  Terms of Service
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-7 text-xs text-emerald-200/80 sm:flex-row sm:pr-16">
          <p>© 2026 ANNSETU. All rights reserved.</p>
          <p className="font-medium tracking-wide text-emerald-100">
            Surplus food. Timely collection. Measurable impact.
          </p>
        </div>
      </div>

      {/* Placeholder Info Modal */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="footer-info-title"
          >
            <div
              aria-hidden="true"
              onClick={() => setModalKey(null)}
              className="absolute inset-0 bg-[#052E16]/70 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 w-full max-w-md rounded-3xl border border-[#166534]/15 bg-white p-6 text-[#1F2937] shadow-2xl"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-semibold text-[#166534]">
                  {activeModal.badge}
                </span>
                <button
                  type="button"
                  onClick={() => setModalKey(null)}
                  aria-label="Close dialog"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 text-[#6B7280] hover:bg-gray-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <h4
                id="footer-info-title"
                className="mt-4 font-heading text-xl font-bold text-[#052E16]"
              >
                {activeModal.title}
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-[#6B7280]">
                {activeModal.body}
              </p>
              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setModalKey(null)}
                  className="rounded-xl bg-[#166534] px-4 py-2 text-sm font-semibold text-white hover:bg-[#052E16]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
