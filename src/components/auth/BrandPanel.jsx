import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Sparkles, QrCode } from 'lucide-react';
import { AnnsetuLogo } from './AnnsetuLogo';
import { ROUTES } from '../../constants/routes';

const HERO_IMAGE_PATH = '/images/community-food-distribution.jpg';

const WORKFLOW_HIGHLIGHTS = [
  {
    icon: Clock,
    title: 'RescueClock Alerts',
    subtitle: 'Prioritise time-sensitive meals',
  },
  {
    icon: Sparkles,
    title: 'SmartMatch Discovery',
    subtitle: 'Connect nearby kitchens & NGOs',
  },
  {
    icon: QrCode,
    title: 'Verified Handovers',
    subtitle: 'OTP & QR pickup confirmation',
  },
];

/**
 * Left-hand visual panel for Sign In:
 * - Clickable ANNSETU brand logo returning to the landing page.
 * - Platform mission and workflow overview without duplicating the registration CTA.
 */
export function BrandPanel() {
  const [imageUnavailable, setImageUnavailable] = useState(false);

  return (
    <aside
      aria-label="Annsetu platform overview"
      className="relative flex flex-col justify-between overflow-hidden bg-[#052E16] text-white lg:min-h-screen"
    >
      {/* Background photograph of community food distribution in India */}
      {!imageUnavailable && (
        <img
          src={HERO_IMAGE_PATH}
          alt="Volunteers distributing fresh meals in an Indian community"
          onError={() => setImageUnavailable(true)}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      )}

      {/* Rich dark green gradient overlay for crisp readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-[#052E16]/95 via-[#052E16]/85 to-[#166534]/80"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#052E16] via-transparent to-[#052E16]/60"
      />

      {/* Subtle decorative radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#10B981]/15 blur-3xl"
      />

      {/* Main content container */}
      <div className="relative z-10 flex h-full flex-col justify-between px-6 py-7 sm:px-10 sm:py-9 lg:px-12 lg:py-11 xl:px-14">
        {/* Top Left Clickable Logo -> Landing Page */}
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

        {/* Center Storytelling Copy & Workflow Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
          className="my-7 lg:my-auto lg:py-10"
        >
          <div className="max-w-lg">
            <h1 className="font-heading text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
              Every Meal Rescued Counts.
            </h1>

            <p className="mt-3.5 text-sm leading-relaxed text-emerald-50/90 sm:text-base lg:text-lg">
              Sign in to coordinate surplus food listings, SmartMatch NGO
              pickups, and verified meal deliveries in real time.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:mt-8 lg:gap-3.5">
            {WORKFLOW_HIGHLIGHTS.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.16 + index * 0.07,
                    ease: 'easeOut',
                  }}
                  className="rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-md transition-colors duration-200 hover:border-emerald-300/40 hover:bg-white/15 lg:p-4"
                >
                  <div className="mb-2.5 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#10B981]/20 text-emerald-300 ring-1 ring-emerald-400/30">
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </div>
                  <h2 className="font-heading text-sm font-semibold leading-snug text-white">
                    {item.title}
                  </h2>
                  <p className="mt-1 hidden text-xs leading-relaxed text-emerald-100/80 sm:block">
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
          transition={{ duration: 0.5, delay: 0.3 }}
          className="border-t border-white/15 pt-4 lg:pt-5"
        >
          <p className="text-xs font-medium tracking-wide text-emerald-100/90 sm:text-sm">
            Surplus food. Timely collection. Measurable impact.
          </p>
        </motion.div>
      </div>
    </aside>
  );
}
