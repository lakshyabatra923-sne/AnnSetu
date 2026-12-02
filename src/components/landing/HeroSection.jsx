import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  CookingPot,
  HandHeart,
  CheckCircle2,
  Clock,
  Sparkles,
  ShieldCheck,
  Utensils,
} from 'lucide-react';
import { HERO_TRUST_ITEMS } from '../../data/landingData';
import { ROUTES } from '../../constants/routes';

/**
 * Two-column editorial hero section with parallax visual showcase
 * and clearly labelled illustrative platform preview cards.
 */
export function HeroSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const cardsY = useTransform(scrollYProgress, [0, 1], [0, -24]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F8FAF5] pb-16 pt-8 sm:pb-24 sm:pt-12 lg:pb-28 lg:pt-16"
    >
      {/* Organic Background Shapes & Decorative Leaves */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-24 h-[460px] w-[460px] rounded-full bg-gradient-to-br from-[#DCFCE7] via-[#ECFDF5] to-transparent opacity-80 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-[340px] w-[340px] rounded-full bg-gradient-to-tr from-[#EAB308]/10 via-[#DCFCE7]/50 to-transparent blur-3xl"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        className="pointer-events-none absolute left-6 top-10 hidden h-20 w-20 text-[#10B981]/15 lg:block"
        fill="currentColor"
      >
        <path d="M96 14C55 16 24 44 18 94c48-4 79-35 78-80z" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        className="pointer-events-none absolute bottom-12 right-12 hidden h-24 w-24 rotate-45 text-[#166534]/10 lg:block"
        fill="currentColor"
      >
        <path d="M96 14C55 16 24 44 18 94c48-4 79-35 78-80z" />
      </svg>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Value Proposition & Dual Role CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="lg:col-span-6"
        >
          <h1 className="font-heading text-4xl font-bold leading-[1.12] tracking-tight text-[#052E16] sm:text-5xl lg:text-[3.4rem]">
            Good Food.
            <br />
            Greater Purpose.
            <br />
            <span className="text-[#10B981]">Zero Waste.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#6B7280] sm:text-lg">
            Every surplus meal is an opportunity to make a difference. Annsetu
            connects kitchens with NGOs to ensure good food reaches the right
            people at the right time.
          </p>

          {/* Primary Role CTAs */}
          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <Link
              to={`${ROUTES.LOGIN}?role=kitchen`}
              className="group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-[#166534] px-6 py-3.5 font-heading text-sm font-semibold text-white shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#052E16] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2 sm:text-base"
            >
              <CookingPot className="h-5 w-5 text-emerald-200" aria-hidden="true" />
              <span>Donate Surplus Food</span>
            </Link>

            <Link
              to={`${ROUTES.LOGIN}?role=ngo`}
              className="group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl border border-[#166534]/25 bg-white px-6 py-3.5 font-heading text-sm font-semibold text-[#052E16] shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-[#10B981] hover:bg-[#ECFDF5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2 sm:text-base"
            >
              <HandHeart className="h-5 w-5 text-[#166534]" aria-hidden="true" />
              <span>Find Available Food</span>
            </Link>
          </div>

          {/* Trust Strip */}
          <ul
            aria-label="Platform workflow highlights"
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-[#166534]/10 pt-6"
          >
            {HERO_TRUST_ITEMS.map((item) => (
              <li
                key={item}
                className="inline-flex items-center gap-2 text-xs font-medium text-[#1F2937] sm:text-sm"
              >
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-[#10B981]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Right Column: Visual Composition + Floating Illustrative UI Cards */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
          className="relative lg:col-span-6"
        >
          <div className="relative mx-auto max-w-xl lg:max-w-none">
            {/* Soft Organic Frame Backdrop */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-[#DCFCE7] via-[#ECFDF5] to-[#EAB308]/15"
            />

            {/* Main Hero Photograph */}
            <motion.div
              style={{ y: imageY }}
              className="relative overflow-hidden rounded-[1.75rem] border border-white/80 bg-[#052E16] shadow-card"
            >
              <img
                src="/images/hero-indian-meals.jpg"
                alt="Freshly prepared Indian meals in clean stainless-steel food donation containers ready for redistribution"
                className="aspect-[16/11] w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#052E16]/55 via-transparent to-transparent"
              />

              {/* Secondary Community Inset Thumbnail */}
              <div className="absolute bottom-4 left-4 hidden items-center gap-3 rounded-2xl border border-white/30 bg-[#052E16]/80 p-2 pr-4 text-white backdrop-blur-md sm:flex">
                <img
                  src="/images/community-food-distribution.jpg"
                  alt="Volunteers distributing warm meals to community members"
                  className="h-12 w-16 rounded-xl object-cover"
                />
                <div>
                  <p className="font-heading text-xs font-semibold">
                    Community Kitchens &amp; NGOs
                  </p>
                  <p className="text-[11px] text-emerald-200">
                    Direct, dignified meal rescue
                  </p>
                </div>
              </div>

              {/* Explicit Illustrative Preview Pill */}
              <div className="absolute right-3.5 top-3.5 rounded-full border border-white/25 bg-[#052E16]/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-100 backdrop-blur-md">
                Illustrative Platform Preview
              </div>
            </motion.div>

            {/* Overlapping Floating UI Preview Cards */}
            <motion.div style={{ y: cardsY }} className="pointer-events-none">
              {/* Top-Left Card: Surplus Food Available */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-auto mt-4 flex items-center gap-3 rounded-2xl border border-[#166534]/15 bg-white/95 p-3 shadow-card backdrop-blur-md sm:absolute sm:-left-6 sm:top-8 sm:mt-0 sm:max-w-[235px]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#166534]">
                  <Utensils className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-[#6B7280]">
                    Sample Preview
                  </p>
                  <p className="truncate font-heading text-xs font-bold text-[#052E16]">
                    Surplus Food Available
                  </p>
                  <p className="truncate text-[11px] text-[#166534]">
                    120 Meals • Hostel Mess B
                  </p>
                </div>
              </motion.div>

              {/* Top-Right Card: RescueClock */}
              <motion.div
                animate={{ y: [0, 7, 0] }}
                transition={{
                  duration: 5,
                  delay: 0.6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="pointer-events-auto mt-3 flex items-center gap-3 rounded-2xl border border-orange-200 bg-white/95 p-3 shadow-card backdrop-blur-md sm:absolute sm:-right-5 sm:top-1/2 sm:mt-0 sm:-translate-y-1/2"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600 ring-1 ring-orange-200">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-orange-600">
                    RescueClock
                  </p>
                  <p className="font-heading text-sm font-bold tabular-nums text-[#052E16]">
                    02:45:00
                  </p>
                </div>
              </motion.div>

              {/* Bottom-Right Cards: NGO Matched & Pickup Confirmed */}
              <div className="mt-3 grid grid-cols-1 gap-3 sm:mt-0 sm:flex sm:items-center sm:justify-end sm:gap-3 sm:pt-4">
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    duration: 4.8,
                    delay: 1.1,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="pointer-events-auto flex items-center gap-2.5 rounded-2xl border border-[#10B981]/25 bg-white/95 px-3.5 py-2.5 shadow-card backdrop-blur-md sm:absolute sm:-bottom-5 sm:left-10"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#ECFDF5] text-[#10B981]">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-heading text-xs font-bold text-[#052E16]">
                      NGO Matched
                    </p>
                    <p className="text-[11px] text-[#6B7280]">
                      Seva Setu • 1.8 km (Preview)
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 5, 0] }}
                  transition={{
                    duration: 5.2,
                    delay: 0.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="pointer-events-auto flex items-center gap-2.5 rounded-2xl border border-[#166534]/15 bg-[#052E16] px-3.5 py-2.5 text-white shadow-card sm:absolute sm:-bottom-6 sm:right-6"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#10B981]/20 text-[#10B981]">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-heading text-xs font-bold">
                      Pickup Confirmed
                    </p>
                    <p className="text-[11px] text-emerald-200">
                      OTP Verified (Sample)
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Caption clarifying illustrative cards */}
            <p className="mt-4 text-center text-xs text-[#6B7280] sm:mt-10 sm:text-right">
              Floating workflow cards above are illustrative platform previews, not live activity.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
