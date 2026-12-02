import React from 'react';
import {
  Clock,
  Calendar,
  Eye,
  Pencil,
  Trash2,
  Building2,
  Package,
} from 'lucide-react';
import { DONATION_STATUSES } from '../../data/kitchenMockData';
import {
  formatDateTime,
  getDeadlineCountdown,
} from '../../utils/kitchenFormatters';
import { StatusBadge } from './StatusBadge';

/**
 * Grid card displaying donation summary, countdown timer, assigned NGO info,
 * and backend-rule-aware actions.
 */
export function DonationCard({
  donation,
  nowMs,
  isHighlighted = false,
  onViewDetails,
  onEdit,
  onCancel,
}) {
  const showCountdown =
    donation.status === DONATION_STATUSES.AVAILABLE ||
    donation.status === DONATION_STATUSES.CLAIMED;

  const countdown = showCountdown
    ? getDeadlineCountdown(donation.pickupDeadline, nowMs)
    : null;

  const canEdit = donation.status === DONATION_STATUSES.AVAILABLE;
  const canCancel =
    donation.status === DONATION_STATUSES.AVAILABLE ||
    donation.status === DONATION_STATUSES.CLAIMED;

  return (
    <article
      id={`donation-card-${donation.id}`}
      className={`group flex flex-col overflow-hidden rounded-2xl border bg-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card ${
        isHighlighted
          ? 'border-[#10B981] ring-4 ring-[#10B981]/25'
          : 'border-gray-200/80'
      }`}
    >
      {/* Image Header */}
      <div className="relative h-44 overflow-hidden bg-[#052E16]">
        <img
          src={donation.imageUrl || '/images/hero-indian-meals.jpg'}
          alt={donation.foodTitle}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#052E16]/70 via-transparent to-transparent"
        />

        <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
          <span className="rounded-lg bg-white/95 px-2.5 py-1 text-[11px] font-bold text-[#052E16] shadow-sm">
            {donation.id}
          </span>
          <StatusBadge status={donation.status} />
        </div>

        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="rounded-lg bg-[#052E16]/80 px-2.5 py-1 text-[11px] font-semibold text-emerald-100 backdrop-blur-sm">
            {donation.category}
          </span>

          {countdown && (
            <span
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold backdrop-blur-sm ${
                countdown.urgency === 'critical'
                  ? 'bg-red-600 text-white'
                  : countdown.urgency === 'warning'
                    ? 'bg-orange-500 text-white'
                    : 'bg-white/95 text-[#052E16]'
              }`}
            >
              <Clock className="h-3 w-3" aria-hidden="true" />
              <span className="tabular-nums">{countdown.label}</span>
            </span>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <h3 className="line-clamp-1 font-heading text-base font-bold text-[#052E16]">
            {donation.foodTitle}
          </h3>

          <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#6B7280]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#166534]">
              <Package className="h-3.5 w-3.5" aria-hidden="true" />
              {donation.quantity} {donation.quantityLabel}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              Posted {formatDateTime(donation.createdAt)}
            </span>
          </div>

          <p className="mt-2 text-xs text-[#6B7280]">
            <strong className="font-semibold text-[#1F2937]">Deadline:</strong>{' '}
            {formatDateTime(donation.pickupDeadline)}
          </p>

          {donation.assignedNgo && (
            <div className="mt-3 flex items-center gap-2 rounded-xl bg-[#ECFDF5] px-3 py-2 text-xs text-[#052E16]">
              <Building2 className="h-3.5 w-3.5 shrink-0 text-[#166534]" aria-hidden="true" />
              <span className="truncate font-medium">
                NGO: <strong>{donation.assignedNgo.name}</strong>
              </span>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-gray-100 pt-3.5">
          <button
            type="button"
            onClick={() => onViewDetails(donation)}
            className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#166534] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#052E16] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>View Details</span>
          </button>

          {canEdit && onEdit && (
            <button
              type="button"
              onClick={() => onEdit(donation)}
              title="Edit donation"
              aria-label={`Edit ${donation.foodTitle}`}
              className="inline-flex min-h-[38px] items-center justify-center gap-1 rounded-xl border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#1F2937] transition-colors hover:border-[#10B981] hover:bg-[#ECFDF5]"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Edit</span>
            </button>
          )}

          {canCancel && onCancel && (
            <button
              type="button"
              onClick={() => onCancel(donation)}
              title="Cancel donation"
              aria-label={`Cancel ${donation.foodTitle}`}
              className="inline-flex min-h-[38px] items-center justify-center gap-1 rounded-xl border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-600 transition-colors hover:bg-red-50"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Cancel</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
