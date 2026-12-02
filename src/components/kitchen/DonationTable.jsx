import React from 'react';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import { DONATION_STATUSES } from '../../data/kitchenMockData';
import { formatDateTime } from '../../utils/kitchenFormatters';
import { StatusBadge } from './StatusBadge';

/**
 * Responsive donations table shared by Kitchen Dashboard (Recent Donations)
 * and My Donations (Table View toggle).
 */
export function DonationTable({
  donations,
  highlightedId = '',
  showManagementActions = false,
  onViewDetails,
  onEdit,
  onCancel,
}) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-gray-200/80 bg-white shadow-soft">
      <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
        <thead className="bg-[#F8FAF9] text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
          <tr>
            <th scope="col" className="px-4 py-3.5">
              Food Name
            </th>
            <th scope="col" className="px-4 py-3.5">
              Quantity
            </th>
            <th scope="col" className="px-4 py-3.5">
              Posted Date
            </th>
            <th scope="col" className="px-4 py-3.5">
              Pickup Deadline
            </th>
            <th scope="col" className="px-4 py-3.5">
              Status
            </th>
            <th scope="col" className="px-4 py-3.5">
              Assigned NGO
            </th>
            <th scope="col" className="px-4 py-3.5 text-right">
              Action
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100 bg-white">
          {donations.map((donation) => {
            const isHighlighted = highlightedId === donation.id;
            const canEdit = donation.status === DONATION_STATUSES.AVAILABLE;
            const canCancel =
              donation.status === DONATION_STATUSES.AVAILABLE ||
              donation.status === DONATION_STATUSES.CLAIMED;

            return (
              <tr
                key={donation.id}
                id={`donation-row-${donation.id}`}
                className={`transition-colors hover:bg-[#F8FAF9] ${
                  isHighlighted ? 'bg-[#ECFDF5]' : ''
                }`}
              >
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-3">
                    <img
                      src={donation.imageUrl || '/images/hero-indian-meals.jpg'}
                      alt=""
                      className="hidden h-10 w-10 shrink-0 rounded-lg object-cover sm:block"
                    />
                    <div>
                      <p className="font-heading text-sm font-semibold text-[#052E16]">
                        {donation.foodTitle}
                      </p>
                      <p className="text-[11px] text-[#6B7280]">
                        {donation.id} • {donation.category}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="whitespace-nowrap px-4 py-3.5 text-xs font-semibold text-[#166534]">
                  {donation.quantity} {donation.quantityLabel}
                </td>

                <td className="whitespace-nowrap px-4 py-3.5 text-xs text-[#6B7280]">
                  {formatDateTime(donation.createdAt)}
                </td>

                <td className="whitespace-nowrap px-4 py-3.5 text-xs text-[#1F2937]">
                  {formatDateTime(donation.pickupDeadline)}
                </td>

                <td className="whitespace-nowrap px-4 py-3.5">
                  <StatusBadge status={donation.status} />
                </td>

                <td className="whitespace-nowrap px-4 py-3.5 text-xs text-[#4B5563]">
                  {donation.assignedNgo?.name || (
                    <span className="text-[#9CA3AF]">Unassigned</span>
                  )}
                </td>

                <td className="whitespace-nowrap px-4 py-3.5 text-right">
                  <div className="inline-flex items-center justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => onViewDetails(donation)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#166534]/20 bg-[#ECFDF5] px-2.5 py-1.5 text-xs font-semibold text-[#166534] transition-colors hover:bg-[#166534] hover:text-white"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View Details</span>
                    </button>

                    {showManagementActions && canEdit && onEdit && (
                      <button
                        type="button"
                        onClick={() => onEdit(donation)}
                        aria-label={`Edit ${donation.foodTitle}`}
                        className="inline-flex items-center justify-center rounded-lg border border-gray-200 p-1.5 text-[#4B5563] hover:border-[#10B981] hover:text-[#166534]"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}

                    {showManagementActions && canCancel && onCancel && (
                      <button
                        type="button"
                        onClick={() => onCancel(donation)}
                        aria-label={`Cancel ${donation.foodTitle}`}
                        className="inline-flex items-center justify-center rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
