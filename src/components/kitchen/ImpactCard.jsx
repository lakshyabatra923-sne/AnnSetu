import React from 'react';
import { Utensils, Leaf, HandHeart, Award, Sparkles } from 'lucide-react';
import { ESTIMATED_KG_PER_MEAL } from '../../data/kitchenMockData';

/**
 * Displays verified Kitchen impact metrics calculated strictly from
 * collected donations, along with the Annsetu sustainability message.
 */
export function ImpactCard({ impact }) {
  const metrics = [
    {
      label: 'Meals Redistributed',
      value: impact.mealsRedistributed.toLocaleString('en-IN'),
      helper: 'From collected donations',
      icon: Utensils,
    },
    {
      label: 'Est. Food Waste Prevented',
      value:
        impact.mealsRedistributed > 0
          ? `${impact.estimatedWasteKg} kg`
          : '0 kg',
      helper: `Calculated at ${ESTIMATED_KG_PER_MEAL} kg/meal`,
      icon: Leaf,
    },
    {
      label: 'NGOs Supported',
      value: impact.ngosSupported,
      helper: 'Distinct verified partners',
      icon: HandHeart,
    },
    {
      label: 'Completion Rate',
      value: `${impact.completionRate}%`,
      helper: 'Collected vs. total posted',
      icon: Award,
    },
  ];

  return (
    <section
      aria-labelledby="your-impact-heading"
      className="rounded-2xl border border-[#166534]/12 bg-white p-5 shadow-soft sm:p-6"
    >
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2
            id="your-impact-heading"
            className="font-heading text-lg font-bold text-[#052E16]"
          >
            Your Impact
          </h2>
          <p className="mt-0.5 text-xs text-[#6B7280] sm:text-sm">
            Verified metrics calculated exclusively from successfully collected
            donations.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-xl border border-[#10B981]/25 bg-[#ECFDF5] px-3.5 py-2 text-xs font-semibold text-[#166534]">
          <Sparkles className="h-4 w-4 shrink-0 text-[#10B981]" aria-hidden="true" />
          <span>
            Good food deserves a second chance —{' '}
            <strong className="text-[#052E16]">
              {impact.mealsRedistributed.toLocaleString('en-IN')} meals
            </strong>{' '}
            rescued
          </span>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <div
              key={metric.label}
              className="rounded-2xl border border-gray-100 bg-[#F8FAF9] p-4 transition-colors hover:border-[#10B981]/35"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#6B7280]">
                  {metric.label}
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#DCFCE7] text-[#166534]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-2.5 font-heading text-2xl font-bold tabular-nums text-[#052E16]">
                {metric.value}
              </p>
              <p className="mt-1 text-[11px] text-[#6B7280]">{metric.helper}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
