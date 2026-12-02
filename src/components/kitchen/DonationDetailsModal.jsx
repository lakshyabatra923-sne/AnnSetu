import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  MapPin,
  Clock,
  User,
  Phone,
  ShieldCheck,
  Building2,
  AlertCircle,
  CheckCircle2,
  Package,
} from 'lucide-react';
import { FOOD_SAFETY_DECLARATIONS } from '../../data/kitchenMockData';
import { formatDateTime } from '../../utils/kitchenFormatters';
import { StatusBadge } from './StatusBadge';
import { DonationTimeline } from './DonationTimeline';

/**
 * Full-detail modal displaying food specs, safety declarations, pickup info,
 * assigned NGO contact details (when permitted), and donation activity timeline.
 */
export function DonationDetailsModal({ donation, onClose }) {
  useEffect(() => {
    if (!donation) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [donation, onClose]);

  return (
    <AnimatePresence>
      {donation && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="donation-details-title"
        >
          <div
            aria-hidden="true"
            onClick={onClose}
            className="fixed inset-0 bg-[#052E16]/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-[#166534]/15 bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-gray-100 px-6 py-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-[#F8FAF9] px-2 py-0.5 text-xs font-bold text-[#166534] ring-1 ring-[#166534]/15">
                    {donation.id}
                  </span>
                  <StatusBadge status={donation.status} size="md" />
                </div>
                <h2
                  id="donation-details-title"
                  className="mt-2 font-heading text-xl font-bold text-[#052E16]"
                >
                  {donation.foodTitle}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close donation details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-gray-200 text-[#6B7280] hover:bg-gray-100"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-6 overflow-y-auto p-6">
              {/* Top Image + Summary */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-12">
                <div className="overflow-hidden rounded-2xl border border-gray-200 bg-[#F8FAF9] sm:col-span-5">
                  <img
                    src={donation.imageUrl || '/images/hero-indian-meals.jpg'}
                    alt={donation.foodTitle}
                    className="h-48 w-full object-cover"
                  />
                </div>

                <div className="space-y-3 sm:col-span-7">
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#ECFDF5] px-3 py-1 text-xs font-semibold text-[#166534]">
                      <Package className="h-3.5 w-3.5" aria-hidden="true" />
                      {donation.quantity} {donation.quantityLabel}
                    </span>
                    <span className="rounded-xl bg-[#F8FAF9] px-3 py-1 text-xs font-semibold text-[#1F2937] ring-1 ring-gray-200">
                      {donation.category}
                    </span>
                  </div>

                  {donation.description && (
                    <p className="text-sm leading-relaxed text-[#4B5563]">
                      {donation.description}
                    </p>
                  )}

                  <div className="grid grid-cols-1 gap-2 rounded-2xl border border-gray-100 bg-[#F8FAF9] p-3.5 text-xs sm:grid-cols-2">
                    <div>
                      <span className="font-medium text-[#6B7280]">Prepared:</span>
                      <p className="mt-0.5 font-semibold text-[#052E16]">
                        {formatDateTime(donation.preparedAt)}
                      </p>
                    </div>
                    <div>
                      <span className="font-medium text-[#6B7280]">
                        Pickup Deadline:
                      </span>
                      <p className="mt-0.5 font-semibold text-orange-700">
                        {formatDateTime(donation.pickupDeadline)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pickup & Storage Details */}
              <div className="grid grid-cols-1 gap-4 rounded-2xl border border-gray-200/80 bg-[#F8FAF9] p-4 sm:grid-cols-2">
                <div className="space-y-2 text-xs">
                  <p className="flex items-start gap-2 text-[#1F2937]">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#166534]"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="block text-[#052E16]">
                        Pickup Address
                      </strong>
                      {donation.pickupAddress}
                    </span>
                  </p>
                  {donation.pickupInstructions && (
                    <p className="pl-6 text-[#6B7280]">
                      Instructions: {donation.pickupInstructions}
                    </p>
                  )}
                </div>

                <div className="space-y-2 text-xs">
                  <p className="flex items-center gap-2 text-[#1F2937]">
                    <User className="h-4 w-4 shrink-0 text-[#166534]" aria-hidden="true" />
                    <span>
                      <strong>Contact:</strong> {donation.contactPerson}
                    </span>
                  </p>
                  <p className="flex items-center gap-2 text-[#1F2937]">
                    <Phone className="h-4 w-4 shrink-0 text-[#166534]" aria-hidden="true" />
                    <span>
                      <strong>Phone:</strong> {donation.contactPhone}
                    </span>
                  </p>
                  <p className="flex items-start gap-2 text-[#1F2937]">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#166534]" aria-hidden="true" />
                    <span>
                      <strong>Storage:</strong> {donation.storageInfo}
                    </span>
                  </p>
                  {donation.allergenInfo && (
                    <p className="flex items-start gap-2 text-amber-800">
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                        aria-hidden="true"
                      />
                      <span>
                        <strong>Allergens:</strong> {donation.allergenInfo}
                      </span>
                    </p>
                  )}
                </div>
              </div>

              {/* Assigned NGO Information */}
              <div className="rounded-2xl border border-[#10B981]/25 bg-[#ECFDF5]/60 p-4">
                <div className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-[#166534]" aria-hidden="true" />
                  <h4 className="font-heading text-sm font-bold text-[#052E16]">
                    Assigned NGO Information
                  </h4>
                </div>

                {donation.assignedNgo ? (
                  <div className="mt-3 grid grid-cols-1 gap-3 text-xs sm:grid-cols-3">
                    <div>
                      <span className="text-[#6B7280]">NGO Name</span>
                      <p className="font-semibold text-[#052E16]">
                        {donation.assignedNgo.name}
                      </p>
                    </div>
                    <div>
                      <span className="text-[#6B7280]">Coordinator</span>
                      <p className="font-semibold text-[#052E16]">
                        {donation.assignedNgo.coordinator || 'Assigned Volunteer'}
                      </p>
                    </div>
                    <div>
                      <span className="text-[#6B7280]">Permitted Contact</span>
                      <p className="font-semibold text-[#052E16]">
                        {donation.assignedNgo.phone || 'Available at pickup'}
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="mt-2 text-xs text-[#6B7280]">
                    No NGO has claimed this donation yet. Once a verified NGO
                    claims it, permitted contact details will appear here.
                  </p>
                )}
              </div>

              {/* Safety Declarations & Timeline */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="rounded-2xl border border-gray-200/80 bg-white p-4">
                  <div className="flex items-center gap-2">
                    <ShieldCheck
                      className="h-4 w-4 text-[#10B981]"
                      aria-hidden="true"
                    />
                    <h4 className="font-heading text-sm font-bold text-[#052E16]">
                      Food Safety Declarations
                    </h4>
                  </div>

                  <ul className="mt-3 space-y-2">
                    {FOOD_SAFETY_DECLARATIONS.map((item) => {
                      const accepted = Boolean(
                        donation.safetyDeclarations?.[item.id]
                      );
                      return (
                        <li
                          key={item.id}
                          className="flex items-start gap-2 text-xs text-[#4B5563]"
                        >
                          <CheckCircle2
                            className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                              accepted ? 'text-[#10B981]' : 'text-gray-300'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{item.label}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="rounded-2xl border border-gray-200/80 bg-white p-4">
                  <DonationTimeline donation={donation} />
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex justify-end border-t border-gray-100 bg-[#F8FAF9] px-6 py-3.5">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-[#166534] px-5 py-2 font-heading text-sm font-semibold text-white transition-colors hover:bg-[#052E16]"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
