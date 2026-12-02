import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ClipboardPlus, Compass, PackageCheck, BadgeCheck } from 'lucide-react';
import { WORKFLOW_STEPS } from '../../data/landingData';

const STEP_ICONS = [ClipboardPlus, Compass, PackageCheck, BadgeCheck];

/**
 * Interactive 4-step redistribution timeline:
 * Horizontal connected timeline on desktop, vertical timeline on mobile.
 */
export function HowItWorks() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative overflow-hidden bg-white py-20 sm:py-24"
    >
      {/* Subtle organic decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-12 h-72 w-72 rounded-full bg-[#DCFCE7]/60 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2
            id="how-it-works-heading"
            className="font-heading text-3xl font-bold tracking-tight text-[#052E16] sm:text-4xl lg:text-[2.65rem]"
          >
            From Surplus to Smiles, in Four Simple Steps.
          </h2>
          <p className="mt-3 text-base text-[#6B7280] sm:text-lg">
            Click or hover any stage below to trace how a surplus meal travels
            safely from kitchen counter to community table.
          </p>
        </motion.div>

        {/* Timeline Wrapper */}
        <div className="relative mt-14">
          {/* Desktop Connecting Dotted Line */}
          <div
            aria-hidden="true"
            className="absolute left-[12.5%] right-[12.5%] top-12 hidden h-0.5 border-t-2 border-dashed border-[#10B981]/35 lg:block"
          />

          {/* Mobile Vertical Connecting Line */}
          <div
            aria-hidden="true"
            className="absolute bottom-10 left-8 top-10 w-0.5 border-l-2 border-dashed border-[#10B981]/35 lg:hidden"
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-4 lg:gap-5">
            {WORKFLOW_STEPS.map((item, idx) => {
              const Icon = STEP_ICONS[idx];
              const isActive = activeStepIndex === idx;

              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="relative pl-16 lg:pl-0"
                >
                  {/* Step Icon Node (Left on mobile, Top Center on desktop) */}
                  <button
                    type="button"
                    onClick={() => setActiveStepIndex(idx)}
                    onMouseEnter={() => setActiveStepIndex(idx)}
                    aria-pressed={isActive}
                    aria-label={`Step ${item.step}: ${item.title}`}
                    className={`absolute left-2 top-5 z-10 flex h-12 w-12 items-center justify-center rounded-2xl border-2 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] lg:static lg:mx-auto lg:h-24 lg:w-24 lg:rounded-3xl ${
                      isActive
                        ? 'border-[#10B981] bg-[#166534] text-white shadow-card'
                        : 'border-[#10B981]/25 bg-[#F8FAF5] text-[#166534] hover:border-[#10B981] hover:bg-[#ECFDF5]'
                    }`}
                  >
                    <div className="flex flex-col items-center">
                      <Icon className="h-5 w-5 lg:h-7 lg:w-7" aria-hidden="true" />
                      <span
                        className={`mt-1 hidden font-heading text-xs font-bold lg:block ${
                          isActive ? 'text-emerald-200' : 'text-[#10B981]'
                        }`}
                      >
                        STEP {item.step}
                      </span>
                    </div>
                  </button>

                  {/* Card Body */}
                  <div
                    onClick={() => setActiveStepIndex(idx)}
                    onMouseEnter={() => setActiveStepIndex(idx)}
                    className={`mt-0 cursor-pointer rounded-2xl border p-5 transition-all duration-200 lg:mt-6 lg:text-center ${
                      isActive
                        ? 'border-[#10B981] bg-[#F8FAF5] shadow-card'
                        : 'border-gray-200/80 bg-white hover:border-[#10B981]/40 hover:bg-[#F8FAF5]/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 lg:justify-center">
                      <span className="font-heading text-xs font-bold tracking-wider text-[#10B981] lg:hidden">
                        STEP {item.step}
                      </span>
                      <span className="rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[11px] font-semibold text-[#166534]">
                        {item.highlight}
                      </span>
                    </div>

                    <h3 className="mt-3 font-heading text-lg font-bold text-[#052E16]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
