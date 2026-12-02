import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChefHat, HandHeart, ArrowRight, UserPlus } from 'lucide-react';
import { ROUTES } from '../../constants/routes';

const ROLE_CARDS = [
  {
    id: 'kitchen',
    title: 'Kitchen Admin',
    subtitle: 'College hostels, canteens & institutional kitchens',
    description:
      'Publish surplus meals with safe-use deadlines, manage NGO requests, and verify handovers.',
    icon: ChefHat,
    to: `${ROUTES.LOGIN}?role=kitchen`,
    cta: 'Continue to Kitchen Sign In',
    badge: 'Donate Surplus Food',
  },
  {
    id: 'ngo',
    title: 'NGO Admin',
    subtitle: 'Community organisations & volunteer food networks',
    description:
      'Discover nearby listings, receive SmartMatch alerts, claim portions, and coordinate pickups.',
    icon: HandHeart,
    to: `${ROUTES.LOGIN}?role=ngo`,
    cta: 'Continue to NGO Sign In',
    badge: 'Find Available Food',
  },
];

/**
 * Accessible modal triggered by "Get Started" for selecting Kitchen or NGO role.
 */
export function RoleSelectionModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="role-modal-title"
        >
          {/* Backdrop */}
          <div
            aria-hidden="true"
            onClick={onClose}
            className="absolute inset-0 bg-[#052E16]/60 backdrop-blur-sm"
          />

          {/* Modal Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl border border-[#166534]/15 bg-[#F8FAF5] p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-semibold text-[#166534]">
                  Choose Your Role
                </span>
                <h2
                  id="role-modal-title"
                  className="mt-3 font-heading text-2xl font-bold text-[#052E16] sm:text-3xl"
                >
                  Get Started with Annsetu
                </h2>
                <p className="mt-1.5 text-sm text-[#6B7280]">
                  Select how your organisation participates in surplus food redistribution.
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white text-[#1F2937] transition-colors hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ROLE_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <Link
                    key={card.id}
                    to={card.to}
                    onClick={onClose}
                    className="group flex flex-col justify-between rounded-2xl border border-[#166534]/15 bg-white p-5 shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-[#10B981] hover:shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#166534] ring-1 ring-[#10B981]/25 transition-colors group-hover:bg-[#166534] group-hover:text-white">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="rounded-full bg-[#F8FAF5] px-2.5 py-1 text-[11px] font-semibold text-[#166534] ring-1 ring-[#166534]/15">
                          {card.badge}
                        </span>
                      </div>

                      <h3 className="mt-4 font-heading text-lg font-bold text-[#052E16]">
                        {card.title}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-[#166534]">
                        {card.subtitle}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#6B7280]">
                        {card.description}
                      </p>
                    </div>

                    <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#166534] group-hover:text-[#052E16]">
                      <span>{card.cta}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                );
              })}
            </div>

            <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-2xl border border-[#166534]/10 bg-white px-4 py-3.5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2.5 text-xs text-[#6B7280] sm:text-sm">
                <UserPlus className="h-4 w-4 shrink-0 text-[#10B981]" aria-hidden="true" />
                <span>
                  New organisation? Check onboarding status on our registration route.
                </span>
              </div>
              <Link
                to={ROUTES.REGISTER}
                onClick={onClose}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#ECFDF5] px-3.5 py-2 text-xs font-semibold text-[#166534] transition-colors hover:bg-[#DCFCE7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
              >
                <span>View Registration</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
