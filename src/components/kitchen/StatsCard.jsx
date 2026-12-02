import React from 'react';

const TONE_CLASSES = {
  forest: {
    card: 'border-[#166534]/15 hover:border-[#166534]/35',
    icon: 'bg-[#ECFDF5] text-[#166534]',
    value: 'text-[#052E16]',
  },
  green: {
    card: 'border-green-200/80 hover:border-green-300',
    icon: 'bg-green-50 text-green-700',
    value: 'text-green-800',
  },
  blue: {
    card: 'border-blue-200/80 hover:border-blue-300',
    icon: 'bg-blue-50 text-blue-700',
    value: 'text-blue-800',
  },
  teal: {
    card: 'border-teal-200/80 hover:border-teal-300',
    icon: 'bg-teal-50 text-teal-700',
    value: 'text-teal-800',
  },
  red: {
    card: 'border-red-200/80 hover:border-red-300',
    icon: 'bg-red-50 text-red-600',
    value: 'text-red-700',
  },
  gray: {
    card: 'border-gray-200 hover:border-gray-300',
    icon: 'bg-gray-100 text-gray-600',
    value: 'text-gray-700',
  },
};

/**
 * Clean KPI statistic card for donation status counts.
 */
export function StatsCard({
  label,
  value,
  icon: Icon,
  tone = 'forest',
  onClick,
}) {
  const styles = TONE_CLASSES[tone] || TONE_CLASSES.forest;
  const Wrapper = onClick ? 'button' : 'div';

  return (
    <Wrapper
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={`flex w-full flex-col justify-between rounded-2xl border bg-white p-4 text-left shadow-soft transition-all duration-150 hover:-translate-y-0.5 hover:shadow-card ${
        styles.card
      } ${
        onClick
          ? 'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]'
          : ''
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[#6B7280]">{label}</span>
        {Icon && (
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${styles.icon}`}
            aria-hidden="true"
          >
            <Icon className="h-[18px] w-[18px]" />
          </span>
        )}
      </div>

      <p className={`mt-3 font-heading text-2xl font-bold tabular-nums ${styles.value}`}>
        {value}
      </p>
    </Wrapper>
  );
}
