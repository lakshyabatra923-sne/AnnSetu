import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UtensilsCrossed, ShieldCheck, Truck } from 'lucide-react';
import { AnnsetuLogo } from './AnnsetuLogo';
import { USER_ROLES } from '../../constants/roles';
import { ROUTES } from '../../constants/routes';

const ROLE_VISUALS = {
  [USER_ROLES.KITCHEN_ADMIN]: {
    image: '/images/community-kitchen-cta.jpg',
    alt: 'Institutional kitchen team preparing wholesome meals for community redistribution',
    badge: 'Kitchen Partner Onboarding',
    headline: 'Turn Surplus Meals into Shared Nourishment.',
    subtitle:
      'Register your hostel, canteen, or institutional kitchen to list safe surplus food in minutes.',
  },
  [USER_ROLES.NGO_ADMIN]: {
    image: '/images/community-food-distribution.jpg',
    alt: 'NGO volunteers coordinating fresh meal distribution in the community',
    badge: 'NGO Partner Onboarding',
    headline: 'Reach Communities Faster with Smart Matching.',
    subtitle:
      'Onboard your NGO to discover nearby surplus meals, claim portions, and coordinate timely pickups.',
  },
};

const ONBOARDING_HIGHLIGHTS = [
  {
    icon: UtensilsCrossed,
    title: 'Zero Surplus Left Behind',
    subtitle: 'List or claim meals in under two minutes',
  },
  {
    icon: Truck,
    title: 'Timely Pickup Coordination',
    subtitle: 'Live availability & safe-use windows',
  },
  {
    icon: ShieldCheck,
    title: 'Verified Partner Network',
    subtitle: 'Role-checked kitchen & NGO accounts',
  },
];

/**
 * Left-hand visual storytelling panel for the split-screen registration page.
 */
export function RegisterBrandPanel({ selectedRole = USER_ROLES.KITCHEN_ADMIN }) {
  const [failedImages, setFailedImages] = useState({});
  const activeVisual =
    ROLE_VISUALS[selectedRole] || ROLE_VISUALS[USER_ROLES.KITCHEN_ADMIN];
  const imageUnavailable = Boolean(failedImages[activeVisual.image]);

  return (
    <aside
      aria-label="Annsetu registration overview"
      className="relative flex flex-col justify-between overflow-hidden bg-[#052E16] text-white lg:min-h-screen"
    >
      {/* Food redistribution background photograph */}
      {!imageUnavailable && (
        <img
          key={activeVisual.image}
          src={activeVisual.image}
          alt={activeVisual.alt}
          onError={() =>
            setFailedImages((prev) => ({ ...prev, [activeVisual.image]: true }))
          }
          className="absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500"
        />
      )}

      {/* Rich forest-green gradient overlays for crisp text contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-[#052E16]/95 via-[#052E16]/84 to-[#166534]/80"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#052E16] via-transparent to-[#052E16]/60"
      />

      {/* Subtle emerald glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#10B981]/15 blur-3xl"
      />

      <div className="relative z-10 flex h-full flex-col justify-between px-6 py-7 sm:px-10 sm:py-9 lg:px-12 lg:py-11 xl:px-14">
        {/* Top Left Clickable Brand Logo -> Landing Page */}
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

        {/* Center Onboarding Copy & Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
          className="my-7 lg:my-auto lg:py-10"
        >
          <div className="max-w-xl">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1 text-xs font-medium tracking-wide text-emerald-200 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
              {activeVisual.badge}
            </span>

            <h1 className="font-heading text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl xl:text-[2.5rem] xl:leading-[1.15]">
              {activeVisual.headline}
            </h1>

            <p className="mt-3.5 max-w-lg text-sm leading-relaxed text-emerald-50/90 sm:text-base lg:text-lg">
              {activeVisual.subtitle}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:mt-9 lg:gap-3.5">
            {ONBOARDING_HIGHLIGHTS.map((item, index) => {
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
