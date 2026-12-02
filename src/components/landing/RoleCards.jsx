import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, ChefHat, HandHeart } from 'lucide-react';
import { ROLE_CARDS_DATA } from '../../data/landingData';

/**
 * Two large, visually distinct premium role cards for Kitchen Admins and NGO Admins.
 */
export function RoleCards() {
  return (
    <section
      aria-labelledby="role-cards-heading"
      className="bg-[#F8FAF5] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2
            id="role-cards-heading"
            className="font-heading text-3xl font-bold tracking-tight text-[#052E16] sm:text-4xl lg:text-[2.65rem]"
          >
            Two Roles. One Shared Mission.
          </h2>
          <p className="mt-3 text-base text-[#6B7280] sm:text-lg">
            Whether you manage an institutional kitchen or coordinate volunteer
            distribution, Annsetu tailors every tool to your workflow.
          </p>
        </motion.div>

        {/* Role Cards Grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {ROLE_CARDS_DATA.map((role, idx) => {
            const isKitchen = role.id === 'kitchen';
            const RoleIcon = isKitchen ? ChefHat : HandHeart;

            return (
              <motion.article
                key={role.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#166534]/12 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card"
              >
                {/* Photo Header with Subtle Hover Zoom */}
                <div className="relative h-64 overflow-hidden bg-[#052E16] sm:h-72">
                  <img
                    src={role.image}
                    alt={role.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#052E16]/80 via-[#052E16]/25 to-transparent"
                  />

                  <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#166534] shadow-sm">
                        <RoleIcon className="h-3.5 w-3.5" aria-hidden="true" />
                        {role.badge}
                      </span>
                      <h3 className="mt-2.5 font-heading text-2xl font-bold text-white sm:text-[1.75rem]">
                        {role.title}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <p className="text-base leading-relaxed text-[#6B7280]">
                      {role.description}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {role.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-center gap-3 text-sm font-medium text-[#1F2937]"
                        >
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-[#10B981]"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 border-t border-gray-100 pt-6">
                    <Link
                      to={role.route}
                      className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl px-6 py-3 font-heading text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2 sm:text-base ${
                        isKitchen
                          ? 'bg-[#166534] text-white hover:bg-[#052E16]'
                          : 'bg-[#052E16] text-white hover:bg-[#166534]'
                      }`}
                    >
                      <span>{role.ctaLabel}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
