import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import { AnnsetuLogo } from '../auth/AnnsetuLogo';
import { NAV_LINKS } from '../../data/landingData';
import { ROUTES } from '../../constants/routes';

/**
 * Sticky glassmorphism navigation bar with active section tracking,
 * scroll progress bar, and responsive mobile drawer.
 */
export function Navbar({ activeSection, onOpenRoleModal }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (event, sectionId) => {
    event.preventDefault();
    setMobileOpen(false);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#166534]/12 bg-[#F8FAF5]/90 shadow-soft backdrop-blur-lg'
          : 'border-b border-transparent bg-[#F8FAF5]/75 backdrop-blur-md'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8"
      >
        {/* Left: Brand Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
          aria-label="Annsetu Home"
        >
          <AnnsetuLogo variant="dark" size="sm" />
        </a>

        {/* Center: Desktop Section Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] ${
                    isActive
                      ? 'text-[#052E16]'
                      : 'text-[#6B7280] hover:text-[#166534]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#DCFCE7]"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right: Auth CTAs (Desktop) */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <Link
            to={ROUTES.LOGIN}
            className="inline-flex min-h-[40px] items-center justify-center rounded-full border border-[#166534]/35 bg-white/80 px-4 py-2 text-sm font-semibold text-[#166534] transition-all hover:border-[#166534] hover:bg-[#ECFDF5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
          >
            Sign In
          </Link>
          <button
            type="button"
            onClick={onOpenRoleModal}
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-[#166534] px-5 py-2 font-heading text-sm font-semibold text-white shadow-soft transition-all hover:bg-[#052E16] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2"
          >
            <span>Get Started</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#166534]/15 bg-white text-[#052E16] transition-colors hover:bg-[#ECFDF5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Scroll Progress Indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="h-[2.5px] w-full bg-gradient-to-r from-[#166534] via-[#10B981] to-[#EAB308]"
      />

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="overflow-hidden border-t border-[#166534]/10 bg-[#F8FAF5]/95 backdrop-blur-lg lg:hidden"
          >
            <div className="mx-auto max-w-7xl space-y-4 px-4 py-5 sm:px-6">
              <ul className="grid grid-cols-2 gap-2">
                {NAV_LINKS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => handleNavClick(e, item.id)}
                        className={`flex min-h-[42px] items-center rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-[#DCFCE7] font-semibold text-[#052E16]'
                            : 'bg-white/80 text-[#1F2937] hover:bg-[#ECFDF5]'
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <Link
                  to={ROUTES.LOGIN}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#166534]/35 bg-white px-4 py-2.5 text-sm font-semibold text-[#166534]"
                >
                  Sign In
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenRoleModal();
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#166534] px-4 py-2.5 font-heading text-sm font-semibold text-white"
                >
                  <span>Get Started</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
