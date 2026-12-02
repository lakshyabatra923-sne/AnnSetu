import React from 'react';
import {
  CheckCircle2,
  Clock,
  XCircle,
  AlertTriangle,
  CircleDot,
} from 'lucide-react';
import { DONATION_STATUSES } from '../../data/kitchenMockData';
import { formatDateTime } from '../../utils/kitchenFormatters';

const STANDARD_STEPS = [
  { key: 'posted', label: 'Posted' },
  { key: DONATION_STATUSES.AVAILABLE, label: 'Available' },
  { key: DONATION_STATUSES.CLAIMED, label: 'Claimed' },
  { key: DONATION_STATUSES.COLLECTED, label: 'Collected' },
];

/**
 * Visualizes the donation lifecycle:
 * Posted -> Available -> Claimed -> Collected, with Cancelled or Expired terminal states.
 */
export function DonationTimeline({ donation }) {
  const status = donation?.status;
  const events = donation?.timeline || [];
  const isTerminalAlternative =
    status === DONATION_STATUSES.CANCELLED ||
    status === DONATION_STATUSES.EXPIRED;

  const findEvent = (key) => events.find((ev) => ev.status === key);

  const reachedIndex = (() => {
    if (status === DONATION_STATUSES.COLLECTED) return 3;
    if (status === DONATION_STATUSES.CLAIMED) return 2;
    if (status === DONATION_STATUSES.AVAILABLE) return 1;
    // Cancelled / Expired could happen after Available or Claimed
    if (findEvent(DONATION_STATUSES.CLAIMED)) return 2;
    if (findEvent(DONATION_STATUSES.AVAILABLE)) return 1;
    return 0;
  })();

  const terminalEvent = isTerminalAlternative ? findEvent(status) : null;

  return (
    <div className="space-y-4">
      <h4 className="font-heading text-sm font-bold text-[#052E16]">
        Donation Activity Timeline
      </h4>

      <ol className="relative space-y-4 pl-6">
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-[9px] top-2 w-0.5 bg-gray-200"
        />

        {STANDARD_STEPS.map((step, index) => {
          const event = findEvent(step.key);
          const isReached = index <= reachedIndex;
          const isSkippedTerminal = isTerminalAlternative && index > reachedIndex;

          return (
            <li key={step.key} className="relative">
              <span
                className={`absolute -left-6 top-0.5 flex h-5 w-5 items-center justify-center rounded-full ring-4 ring-white ${
                  isReached
                    ? 'bg-[#10B981] text-white'
                    : isSkippedTerminal
                      ? 'bg-gray-200 text-gray-400'
                      : 'border border-gray-300 bg-white text-gray-400'
                }`}
              >
                {isReached ? (
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <CircleDot className="h-3 w-3" aria-hidden="true" />
                )}
              </span>

              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p
                  className={`text-xs font-bold ${
                    isReached ? 'text-[#052E16]' : 'text-[#6B7280]'
                  }`}
                >
                  {event?.label || step.label}
                </p>
                {event?.timestamp && (
                  <span className="text-[11px] text-[#6B7280]">
                    {formatDateTime(event.timestamp)}
                  </span>
                )}
              </div>

              {event?.note && (
                <p className="mt-0.5 text-xs text-[#6B7280]">{event.note}</p>
              )}
            </li>
          );
        })}

        {isTerminalAlternative && (
          <li className="relative">
            <span
              className={`absolute -left-6 top-0.5 flex h-5 w-5 items-center justify-center rounded-full ring-4 ring-white ${
                status === DONATION_STATUSES.CANCELLED
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-600 text-white'
              }`}
            >
              {status === DONATION_STATUSES.CANCELLED ? (
                <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </span>

            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p
                className={`text-xs font-bold ${
                  status === DONATION_STATUSES.CANCELLED
                    ? 'text-red-700'
                    : 'text-gray-700'
                }`}
              >
                {terminalEvent?.label ||
                  (status === DONATION_STATUSES.CANCELLED
                    ? 'Cancelled'
                    : 'Expired')}
              </p>
              {terminalEvent?.timestamp && (
                <span className="text-[11px] text-[#6B7280]">
                  {formatDateTime(terminalEvent.timestamp)}
                </span>
              )}
            </div>

            {(terminalEvent?.note || donation?.cancellationReason) && (
              <p className="mt-0.5 text-xs text-[#6B7280]">
                {terminalEvent?.note || donation.cancellationReason}
              </p>
            )}
          </li>
        )}
      </ol>

      {!isTerminalAlternative && status !== DONATION_STATUSES.COLLECTED && (
        <p className="flex items-center gap-1.5 rounded-xl bg-[#F8FAF9] px-3 py-2 text-[11px] text-[#6B7280]">
          <Clock className="h-3.5 w-3.5 shrink-0 text-[#166534]" aria-hidden="true" />
          <span>
            Collection confirmation is completed by the assigned NGO upon handover.
          </span>
        </p>
      )}
    </div>
  );
}
