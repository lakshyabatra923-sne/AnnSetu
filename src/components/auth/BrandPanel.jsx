import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Leaf, Handshake, BarChart3 } from 'lucide-react';
import { AnnsetuLogo } from './AnnsetuLogo';
import { ROUTES } from '../../constants/routes';

const HERO_IMAGE_PATH = '/images/community-food-distribution.jpg';

const FEATURE_HIGHLIGHTS = [
  {
    icon: Leaf,
    title: 'Reduce Food Waste',
    subtitle: 'Rescue fresh surplus meals before spoilage',
  },
  {
    icon: Handshake,
    title: 'Connect Kitchens & NGOs',
    subtitle: 'Bridge hostels and messes with verified NGOs',
  },
  {
    icon: BarChart3,
    title: 'Create Measurable Impact',
    subtitle: 'Track every meal safely served to communities',
  },
];

/**
 * Left-hand branding & visual storytelling panel (55% on desktop, compact banner on mobile).
 */
export function BrandPanel() {
  const [imageUnavailable, setImageUnavailable] = useState(false);

  return (
    <aside
      aria-label="Annsetu platform overview"
      className="relative flex flex-col justify-between overflow-hidden bg-[#052E16] text-white lg:min-h-screen"
    >
      {/* Background photograph of volunteers distributing fresh food in an Indian community */}
      {!imageUnavailable && (
        <img
          src={HERO_IMAGE_PATH}
          alt="Volunteers distributing fresh meals in an Indian community"
          onError={() => setImageUnavailable(true)}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      )}

      {/* Dark green gradient overlay preserving photo warmth and crisp text readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-[#052E16]/88 via-[#052E16]/75 to-[#166534]/68"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#052E16]/95 via-[#052E16]/25 to-[#052E16]/55"
      />

      {/* Subtle decorative emerald radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#10B981]/20 blur-3xl"
      />

      {/* Main content container */}
      <div className="relative z-10 flex h-full flex-col justify-between px-5 py-5 sm:px-9 sm:py-8 lg:px-12 lg:py-10 xl:px-14">
        {/* Top Left ANNSETU Logo -> Landing Page */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <Link
            to={ROUTES.HOME}
            aria-label="Return to Annsetu landing page"
            className="inline-flex rounded-xl transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
          >
            <AnnsetuLogo variant="light" />
          </Link>
        </motion.div>

        {/* Center Headline, Subheadline & Three Feature Cards */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
          className="my-5 sm:my-7 lg:my-auto lg:py-10"
        >
          <div className="max-w-xl">
            <h1 className="font-heading text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl lg:text-[2.5rem] lg:leading-[1.15] xl:text-[2.75rem]">
              Good Food Deserves a Second Chance.
            </h1>

            <p className="mt-2.5 text-sm leading-relaxed text-emerald-50/90 sm:mt-3.5 sm:text-base lg:text-lg">
              Connecting surplus food with communities that need it most.
            </p>
          </div>

          {/* Three Feature Cards: compact horizontal pills on mobile, clean glass cards on sm+ */}
          <div className="mt-4 flex flex-wrap gap-2 sm:mt-6 sm:grid sm:grid-cols-3 sm:gap-3 lg:mt-8 lg:gap-3.5">
            {FEATURE_HIGHLIGHTS.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.14 + index * 0.06,
                    ease: 'easeOut',
                  }}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 py-2 backdrop-blur-md transition-colors duration-200 hover:border-emerald-300/40 hover:bg-white/15 sm:block sm:rounded-2xl sm:p-3.5 lg:p-4"
                >
                  <div className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#10B981]/25 text-emerald-300 ring-1 ring-emerald-400/30 sm:mb-2.5 sm:h-9 sm:w-9 sm:rounded-xl">
                    <Icon className="h-3.5 w-3.5 sm:h-[18px] sm:w-[18px]" aria-hidden="true" />
                  </div>
                  <h2 className="font-heading text-xs font-semibold leading-snug text-white sm:text-sm">
                    {item.title}
                  </h2>
                  <p className="mt-1 hidden text-xs leading-relaxed text-emerald-100/85 sm:block">
                    {item.subtitle}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Bottom Tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="border-t border-white/15 pt-3.5 lg:pt-5"
        >
          <p className="text-xs font-medium tracking-wide text-emerald-100/90 sm:text-sm">
            Surplus food. Timely collection. Measurable impact.
          </p>
        </motion.div>
      </div>
    </aside>
  );
}
