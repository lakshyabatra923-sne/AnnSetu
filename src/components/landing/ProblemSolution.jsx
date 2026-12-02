import React from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  Trash2,
  HeartHandshake,
  Leaf,
} from 'lucide-react';
import { PROBLEM_POINTS, SOLUTION_POINTS } from '../../data/landingData';

/**
 * Side-by-side visual storytelling comparing unmanaged food waste
 * with Annsetu's coordinated surplus redistribution workflow.
 */
export function ProblemSolution() {
  return (
    <section
      id="about"
      aria-labelledby="problem-solution-heading"
      className="relative bg-[#F8FAF5] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2
            id="problem-solution-heading"
            className="font-heading text-3xl font-bold tracking-tight text-[#052E16] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]"
          >
            Food Should Feed People, Not Landfills.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#6B7280] sm:text-lg">
            Institutional kitchens often prepare extra meals while nearby
            shelters struggle with shortages. The challenge is rarely scarcity—it
            is timely coordination.
          </p>
        </motion.div>

        {/* Side-by-Side Comparison Grid */}
        <div className="relative mt-14 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-11 lg:gap-4">
          {/* Left Side: The Problem */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between rounded-3xl border border-amber-200/80 bg-white p-6 shadow-soft sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2.5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-50 text-amber-700 ring-1 ring-amber-200">
                    <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
                      Current Gap
                    </p>
                    <h3 className="font-heading text-xl font-bold text-[#1F2937]">
                      The Problem
                    </h3>
                  </div>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-50 text-amber-600">
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <ul className="mt-7 space-y-4">
                {PROBLEM_POINTS.map((point) => (
                  <li
                    key={point.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-amber-100 bg-amber-50/40 p-4"
                  >
                    <span
                      className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber-500"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-heading text-sm font-semibold text-[#1F2937]">
                        {point.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#6B7280] sm:text-sm">
                        {point.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Center Transformation Connector */}
          <div className="flex items-center justify-center py-2 lg:col-span-1 lg:py-0">
            <div className="flex flex-row items-center gap-2 rounded-full border border-[#10B981]/30 bg-white px-4 py-2.5 shadow-card lg:flex-col lg:px-2.5 lg:py-5">
              <Leaf className="h-4 w-4 text-[#166534]" aria-hidden="true" />
              <ArrowRight
                className="h-5 w-5 rotate-90 text-[#10B981] lg:rotate-0"
                aria-hidden="true"
              />
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#166534] lg:[writing-mode:vertical-rl]">
                Bridge
              </span>
            </div>
          </div>

          {/* Right Side: Our Solution */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between rounded-3xl border border-[#10B981]/30 bg-gradient-to-br from-white via-[#F8FAF5] to-[#ECFDF5] p-6 shadow-card sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2.5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#166534] text-white shadow-soft">
                    <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#166534]">
                      With Annsetu
                    </p>
                    <h3 className="font-heading text-xl font-bold text-[#052E16]">
                      Our Solution
                    </h3>
                  </div>
                </div>
                <span className="rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-semibold text-[#166534]">
                  Structured Flow
                </span>
              </div>

              <ul className="mt-7 space-y-4">
                {SOLUTION_POINTS.map((point) => (
                  <li
                    key={point.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-[#10B981]/20 bg-white/90 p-4 shadow-sm"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#10B981]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-heading text-sm font-semibold text-[#052E16]">
                        {point.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#6B7280] sm:text-sm">
                        {point.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Core Mission Statement Banner */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45 }}
          className="mt-10 rounded-2xl border border-[#166534]/15 bg-[#052E16] px-6 py-6 text-center shadow-card sm:px-10"
        >
          <p className="font-heading text-lg font-semibold text-white sm:text-xl">
            &ldquo;Annsetu bridges the gap between food availability and food
            accessibility.&rdquo;
          </p>
        </motion.div>
      </div>
    </section>
  );
}
