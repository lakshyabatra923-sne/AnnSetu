import React from 'react';
import { BadgeCheck } from 'lucide-react';
import { DONATION_STATUSES } from '../../data/kitchenMockData';

const STATUS_STYLES = {
  [DONATION_STATUSES.AVAILABLE]: {
    label: 'Available',
    badgeClass: 'bg-green-50 text-green-700 ring-green-600/20',
    dotClass: 'bg-green-600',
  },
  [DONATION_STATUSES.CLAIMED]: {
    label: 'Claimed',
    badgeClass: 'bg-blue-50 text-blue-700 ring-blue-600/20',
    dotClass: 'bg-blue-600',
  },
  [DONATION_STATUSES.COLLECTED]: {
    label: 'Collected',
    badgeClass: 'bg-teal-50 text-teal-700 ring-teal-600/20',
    dotClass: 'bg-teal-600',
  },
  [DONATION_STATUSES.CANCELLED]: {
    label: 'Cancelled',
    badgeClass: 'bg-red-50 text-red-700 ring-red-600/20',
    dotClass: 'bg-red-600',
  },
  [DONATION_STATUSES.EXPIRED]: {
    label: 'Expired',
    badgeClass: 'bg-gray-100 text-gray-700 ring-gray-500/20',
    dotClass: 'bg-gray-500',
  },
};

/**
 * Colour-coded status pill matching ANNSETU backend donation status conventions.
 */
export function StatusBadge({ status, size = 'sm' }) {
  const config =
    STATUS_STYLES[status] || STATUS_STYLES[DONATION_STATUSES.AVAILABLE];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-semibold ring-1 ring-inset ${
        size === 'md' ? 'px-3 py-1 text-xs' : 'px-2.5 py-0.5 text-[11px]'
      } ${config.badgeClass}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${config.dotClass}`}
        aria-hidden="true"
      />
      <span>{config.label}</span>
    </span>
  );
}

/**
 * Verification badge rendered strictly from actual verification status.
 */
export function VerifiedKitchenBadge({ isVerified }) {
  if (!isVerified) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 ring-1 ring-amber-300/60">
        Verification Pending
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[11px] font-semibold text-[#166534] ring-1 ring-[#10B981]/30">
      <BadgeCheck className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
      <span>Verified Kitchen</span>
    </span>
  );
}
