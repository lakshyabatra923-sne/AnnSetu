import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Reusable meaningful empty state with icon, guidance, and optional action button.
 */
export function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  actionTo,
  onAction,
  compact = false,
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#166534]/20 bg-white text-center ${
        compact ? 'px-5 py-8' : 'px-6 py-12'
      }`}
    >
      {Icon && (
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ECFDF5] text-[#166534] ring-1 ring-[#10B981]/25">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
      )}

      <h3 className="mt-4 font-heading text-base font-bold text-[#052E16] sm:text-lg">
        {title}
      </h3>
      <p className="mt-1.5 max-w-md text-sm leading-relaxed text-[#6B7280]">
        {description}
      </p>

      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="mt-5 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-[#166534] px-5 py-2 font-heading text-sm font-semibold text-white shadow-soft transition-colors hover:bg-[#052E16] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
        >
          {actionLabel}
        </Link>
      )}

      {actionLabel && onAction && !actionTo && (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-[#166534]/25 bg-[#F8FAF9] px-5 py-2 font-heading text-sm font-semibold text-[#166534] transition-colors hover:bg-[#ECFDF5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
