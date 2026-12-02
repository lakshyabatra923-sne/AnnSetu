import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert } from 'lucide-react';
import { TRUST_PILLARS } from '../../data/landingData';

/**
 * Food safety & trust section communicating workflow safeguards
 * and an explicit disclaimer regarding food consumption responsibility.
 */
export function TrustSection() {
  return (
    <section
      aria-labelledby="trust-heading"
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2
            id="trust-heading"
            className="font-heading text-3xl font-bold tracking-tight text-[#052E16] sm:text-4xl lg:text-[2.65rem]"
          >
            Responsible Redistribution Starts with Trust.
          </h2>
          <p className="mt-3 text-base text-[#6B7280] sm:text-lg">
            Built-in transparency checkpoints help kitchens and NGOs coordinate
            safely without guesswork.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="rounded-3xl border border-[#166534]/12 bg-[#F8FAF5] p-6 shadow-soft transition-all duration-200 hover:-translate-y-1 hover:border-[#10B981]/40 hover:shadow-card"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DCFCE7] text-[#166534]">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-bold text-[#052E16]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#6B7280]">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Explicit Responsibility Disclaimer */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45 }}
          className="mt-10 flex flex-col items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-5 text-sm text-amber-950 sm:flex-row sm:items-center"
        >
          <ShieldAlert
            className="h-5 w-5 shrink-0 text-amber-700"
            aria-hidden="true"
          />
          <p className="leading-relaxed">
            <strong>Important Notice:</strong> Annsetu provides coordination,
            deadline-tracking, and verification tools to support responsible
            surplus food redistribution. Food quality, storage hygiene, and
            consumption suitability remain the responsibility of participating
            kitchens and recipient organisations; Annsetu does not certify or
            guarantee that listed food is safe for consumption.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
