import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { IMPACT_METRICS } from '../../data/landingData';

/**
 * Animated counter that smoothly counts up when scrolled into view.
 */
function AnimatedMetricValue({ target, suffix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplayValue(target);
      return undefined;
    }

    const duration = 1100;
    const start = window.performance.now();
    let frameId;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * target));
      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [isInView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

/**
 * Dark forest-green impact strip displaying verified totals
 * (initialised to 0 until live backend analytics APIs are connected).
 */
export function ImpactStats() {
  return (
    <section
      id="impact"
      aria-labelledby="impact-heading"
      className="relative overflow-hidden bg-[#052E16] py-14 text-white sm:py-16"
    >
      {/* Subtle Emerald Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-64 w-[640px] -translate-x-1/2 rounded-full bg-[#10B981]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#10B981]">
              Measurable Social Impact
            </p>
            <h2
              id="impact-heading"
              className="mt-1 font-heading text-2xl font-bold text-white sm:text-3xl"
            >
              Built for Trackable Food Rescue
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {IMPACT_METRICS.map((metric, idx) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={metric.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group rounded-2xl border border-white/12 bg-white/[0.06] p-6 backdrop-blur-sm transition-all duration-200 hover:border-[#10B981]/50 hover:bg-white/[0.09]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#10B981]/20 text-[#10B981] ring-1 ring-[#10B981]/30">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-200">
                    {metric.note}
                  </span>
                </div>

                <p className="mt-5 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  <AnimatedMetricValue
                    target={metric.value}
                    suffix={metric.suffix}
                  />
                </p>

                <p className="mt-1.5 text-sm font-medium text-emerald-100/85">
                  {metric.label}
                </p>
              </motion.div>
            );
          })}
        </div>

        <p className="mt-6 text-center text-xs text-emerald-200/75 sm:text-left">
          Live verified totals will populate automatically once kitchens and NGOs begin completing pickups.
        </p>
      </div>
    </section>
  );
}
