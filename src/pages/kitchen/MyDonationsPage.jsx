import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search,
  LayoutGrid,
  List,
  Plus,
  Package,
  AlertTriangle,
  X,
  Loader2,
} from 'lucide-react';
import { ROUTES } from '../../constants/routes';
import {
  DONATION_STATUSES,
  FOOD_CATEGORIES,
  QUANTITY_LABELS,
} from '../../data/kitchenMockData';
import { useKitchen } from '../../context/KitchenContext';
import { toDateTimeLocalValue } from '../../utils/kitchenFormatters';
import { KitchenLayout } from '../../components/kitchen/KitchenLayout';
import { LoadingSkeleton } from '../../components/kitchen/LoadingSkeleton';
import { EmptyState } from '../../components/kitchen/EmptyState';
import { DonationCard } from '../../components/kitchen/DonationCard';
import { DonationTable } from '../../components/kitchen/DonationTable';
import { DonationDetailsModal } from '../../components/kitchen/DonationDetailsModal';

const STATUS_TABS = [
  { id: 'all', label: 'All Donations' },
  { id: DONATION_STATUSES.AVAILABLE, label: 'Available' },
  { id: DONATION_STATUSES.CLAIMED, label: 'Claimed' },
  { id: DONATION_STATUSES.COLLECTED, label: 'Collected' },
  { id: DONATION_STATUSES.CANCELLED, label: 'Cancelled' },
  { id: DONATION_STATUSES.EXPIRED, label: 'Expired' },
];

/**
 * Donation management page with status tabs, search, date-range filter,
 * sorting, grid/table view toggle, edit modal, cancel confirmation, and
 * notification click scroll-and-highlight support.
 */
export function MyDonationsPage({ onSignOut }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialStatus = searchParams.get('status') || 'all';
  const initialSort = searchParams.get('sort') || 'newest';
  const highlightParam = searchParams.get('highlight') || '';

  const {
    donations,
    analytics,
    isLoading,
    updateDonation,
    cancelDonation,
    addToast,
  } = useKitchen();

  const [activeStatus, setActiveStatus] = useState(initialStatus);
  const [searchQuery, setSearchQuery] = useState('');
  const [dateRange, setDateRange] = useState('all');
  const [sortBy, setSortBy] = useState(initialSort);
  const [viewMode, setViewMode] = useState('grid');
  const [nowMs, setNowMs] = useState(() => Date.now());

  const [highlightedId, setHighlightedId] = useState(highlightParam);
  const [detailsDonation, setDetailsDonation] = useState(null);
  const [editingDonation, setEditingDonation] = useState(null);
  const [editValues, setEditValues] = useState(null);
  const [editError, setEditError] = useState('');
  const [isSavingEdit, setIsSavingEdit] = useState(false);

  const [cancellingDonation, setCancellingDonation] = useState(null);
  const [cancelReason, setCancelReason] = useState('');
  const [isCancelling, setIsCancelling] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const paramStatus = searchParams.get('status');
    if (paramStatus) setActiveStatus(paramStatus);
    const paramSort = searchParams.get('sort');
    if (paramSort) setSortBy(paramSort);
  }, [searchParams]);

  // Handle notification click deep-linking: switch to All Donations, scroll to card, and highlight temporarily.
  useEffect(() => {
    if (!highlightParam || isLoading) return undefined;
    setActiveStatus('all');
    setSearchQuery('');
    setDateRange('all');
    setHighlightedId(highlightParam);

    const scrollTimer = window.setTimeout(() => {
      const cardEl =
        document.getElementById(`donation-card-${highlightParam}`) ||
        document.getElementById(`donation-row-${highlightParam}`);
      if (cardEl) {
        cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 150);

    const clearTimer = window.setTimeout(() => {
      setHighlightedId('');
      if (searchParams.get('highlight')) {
        const next = new window.URLSearchParams(searchParams);
        next.delete('highlight');
        setSearchParams(next, { replace: true });
      }
    }, 4000);

    return () => {
      window.clearTimeout(scrollTimer);
      window.clearTimeout(clearTimer);
    };
  }, [highlightParam, isLoading, searchParams, setSearchParams]);

  const tabCounts = useMemo(
    () => ({
      all: analytics.counts.total,
      [DONATION_STATUSES.AVAILABLE]: analytics.counts.available,
      [DONATION_STATUSES.CLAIMED]: analytics.counts.claimed,
      [DONATION_STATUSES.COLLECTED]: analytics.counts.collected,
      [DONATION_STATUSES.CANCELLED]: analytics.counts.cancelled,
      [DONATION_STATUSES.EXPIRED]: analytics.counts.expired,
    }),
    [analytics.counts]
  );

  const filteredDonations = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    return donations
      .filter((item) => {
        if (activeStatus !== 'all' && item.status !== activeStatus) {
          return false;
        }
        if (query) {
          const haystack =
            `${item.foodTitle} ${item.id} ${item.category} ${item.assignedNgo?.name || ''}`.toLowerCase();
          if (!haystack.includes(query)) return false;
        }
        if (dateRange !== 'all') {
          const createdMs = new Date(item.createdAt).getTime();
          if (dateRange === 'today' && createdMs < todayStart.getTime()) {
            return false;
          }
          if (
            dateRange === '7d' &&
            createdMs < Date.now() - 7 * 24 * 60 * 60 * 1000
          ) {
            return false;
          }
          if (
            dateRange === '30d' &&
            createdMs < Date.now() - 30 * 24 * 60 * 60 * 1000
          ) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'oldest') {
          return new Date(a.createdAt) - new Date(b.createdAt);
        }
        if (sortBy === 'deadline') {
          return new Date(a.pickupDeadline) - new Date(b.pickupDeadline);
        }
        return new Date(b.createdAt) - new Date(a.createdAt);
      });
  }, [donations, activeStatus, searchQuery, dateRange, sortBy]);

  const openEditModal = (donation) => {
    setEditingDonation(donation);
    setEditValues({
      foodTitle: donation.foodTitle,
      category: donation.category,
      description: donation.description || '',
      quantity: String(donation.quantity),
      quantityLabel: donation.quantityLabel,
      pickupDeadline: toDateTimeLocalValue(donation.pickupDeadline),
      storageInfo: donation.storageInfo,
      pickupAddress: donation.pickupAddress,
      pickupInstructions: donation.pickupInstructions || '',
    });
    setEditError('');
  };

  const handleSaveEdit = async (event) => {
    event.preventDefault();
    if (!editingDonation || isSavingEdit) return;

    const qty = Number(editValues.quantity);
    const deadlineMs = new Date(editValues.pickupDeadline).getTime();
    if (!editValues.foodTitle.trim()) {
      setEditError('Food title is required.');
      return;
    }
    if (!qty || qty <= 0) {
      setEditError('Meal quantity must be positive.');
      return;
    }
    if (!editValues.pickupDeadline || Number.isNaN(deadlineMs) || deadlineMs <= Date.now()) {
      setEditError('Pickup deadline must be in the future.');
      return;
    }

    setIsSavingEdit(true);
    try {
      await updateDonation(editingDonation.id, {
        ...editValues,
        quantity: qty,
        pickupDeadline: new Date(editValues.pickupDeadline).toISOString(),
      });
      setEditingDonation(null);
    } catch (err) {
      setEditError(err?.message || 'Unable to update donation.');
    } finally {
      setIsSavingEdit(false);
    }
  };

  const handleConfirmCancel = async () => {
    if (!cancellingDonation || isCancelling) return;
    setIsCancelling(true);
    try {
      await cancelDonation(cancellingDonation.id, cancelReason);
      setCancellingDonation(null);
      setCancelReason('');
    } catch (err) {
      addToast({
        type: 'error',
        title: 'Cancellation Failed',
        message: err?.message || 'Unable to cancel this donation.',
      });
    } finally {
      setIsCancelling(false);
    }
  };

  const resetFilters = () => {
    setActiveStatus('all');
    setSearchQuery('');
    setDateRange('all');
    setSortBy('newest');
  };

  return (
    <KitchenLayout pageTitle="My Donations" onSignOut={onSignOut}>
      <div className="space-y-6">
        {/* Page Intro + CTA */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#166534]/12 bg-white p-5 shadow-soft sm:flex-row sm:items-center sm:p-6">
          <div>
            <h2 className="font-heading text-2xl font-bold tracking-tight text-[#052E16]">
              My Donations
            </h2>
            <p className="mt-1 text-sm text-[#6B7280]">
              Manage your food donations and track their journey.
            </p>
          </div>

          <Link
            to={ROUTES.KITCHEN_POST_FOOD}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#166534] px-5 py-2.5 font-heading text-sm font-semibold text-white shadow-soft transition-colors hover:bg-[#052E16]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Post Surplus Food</span>
          </Link>
        </div>

        {/* Status Tabs */}
        <div
          role="tablist"
          aria-label="Filter donations by status"
          className="flex flex-wrap gap-2"
        >
          {STATUS_TABS.map((tab) => {
            const selected = activeStatus === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveStatus(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] ${
                  selected
                    ? 'border-[#166534] bg-[#166534] text-white shadow-soft'
                    : 'border-gray-200 bg-white text-[#4B5563] hover:border-[#10B981]/50 hover:text-[#052E16]'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    selected
                      ? 'bg-white/20 text-white'
                      : 'bg-[#F8FAF9] text-[#166534]'
                  }`}
                >
                  {tabCounts[tab.id] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search, Date Range, Sort & View Toggle Bar */}
        <div className="grid grid-cols-1 gap-3 rounded-2xl border border-gray-200/80 bg-white p-4 shadow-soft md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by food name, ID, or NGO..."
              aria-label="Search donations by food name"
              className="min-h-[42px] w-full rounded-xl border border-gray-200 bg-[#F8FAF9] py-2 pl-10 pr-4 text-sm text-[#1F2937] placeholder-[#6B7280] focus:border-[#10B981] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <select
              value={activeStatus}
              onChange={(e) => setActiveStatus(e.target.value)}
              aria-label="Filter by donation status"
              className="min-h-[42px] w-full rounded-xl border border-gray-200 bg-[#F8FAF9] px-3 py-2 text-xs font-medium text-[#1F2937] focus:border-[#10B981] focus:bg-white focus:outline-none"
            >
              {STATUS_TABS.map((tab) => (
                <option key={tab.id} value={tab.id}>
                  Status: {tab.label}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              aria-label="Filter by date range"
              className="min-h-[42px] w-full rounded-xl border border-gray-200 bg-[#F8FAF9] px-3 py-2 text-xs font-medium text-[#1F2937] focus:border-[#10B981] focus:bg-white focus:outline-none"
            >
              <option value="all">All Dates</option>
              <option value="today">Posted Today</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort donations"
              className="min-h-[42px] w-full rounded-xl border border-gray-200 bg-[#F8FAF9] px-3 py-2 text-xs font-medium text-[#1F2937] focus:border-[#10B981] focus:bg-white focus:outline-none"
            >
              <option value="newest">Sort: Newest</option>
              <option value="oldest">Sort: Oldest</option>
              <option value="deadline">Sort: Pickup Deadline</option>
            </select>
          </div>

          <div className="flex items-center justify-end md:col-span-1">
            <div className="inline-flex rounded-xl border border-gray-200 bg-[#F8FAF9] p-1">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                aria-pressed={viewMode === 'grid'}
                className={`rounded-lg p-1.5 transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[#166534] text-white'
                    : 'text-[#6B7280] hover:text-[#052E16]'
                }`}
              >
                <LayoutGrid className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                aria-label="Table view"
                aria-pressed={viewMode === 'table'}
                className={`rounded-lg p-1.5 transition-colors ${
                  viewMode === 'table'
                    ? 'bg-[#166534] text-white'
                    : 'text-[#6B7280] hover:text-[#052E16]'
                }`}
              >
                <List className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Donations List / Empty States */}
        {isLoading ? (
          <LoadingSkeleton variant="cards" />
        ) : donations.length === 0 ? (
          <EmptyState
            icon={Package}
            title="No donations posted yet"
            description="Start sharing surplus food from your kitchen so nearby NGOs can claim and distribute it."
            actionLabel="+ Post Surplus Food"
            actionTo={ROUTES.KITCHEN_POST_FOOD}
          />
        ) : filteredDonations.length === 0 ? (
          <EmptyState
            icon={Search}
            title={
              activeStatus === DONATION_STATUSES.AVAILABLE && !searchQuery
                ? 'No active donations'
                : 'No matching donations found'
            }
            description={
              activeStatus === DONATION_STATUSES.AVAILABLE && !searchQuery
                ? 'You have no available surplus listings at the moment.'
                : 'Try clearing your search term or switching the status and date filters.'
            }
            actionLabel="Reset Filters"
            onAction={resetFilters}
          />
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredDonations.map((donation) => (
              <DonationCard
                key={donation.id}
                donation={donation}
                nowMs={nowMs}
                isHighlighted={highlightedId === donation.id}
                onViewDetails={setDetailsDonation}
                onEdit={openEditModal}
                onCancel={setCancellingDonation}
              />
            ))}
          </div>
        ) : (
          <DonationTable
            donations={filteredDonations}
            highlightedId={highlightedId}
            showManagementActions
            onViewDetails={setDetailsDonation}
            onEdit={openEditModal}
            onCancel={setCancellingDonation}
          />
        )}
      </div>

      {/* Donation Details Modal */}
      <DonationDetailsModal
        donation={detailsDonation}
        onClose={() => setDetailsDonation(null)}
      />

      {/* Edit Donation Modal (permitted only for Available donations) */}
      {editingDonation && editValues && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-donation-title"
        >
          <div
            aria-hidden="true"
            onClick={() => !isSavingEdit && setEditingDonation(null)}
            className="fixed inset-0 bg-[#052E16]/60 backdrop-blur-sm"
          />
          <form
            onSubmit={handleSaveEdit}
            className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#166534]/15 bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-gray-100 pb-3.5">
              <h3
                id="edit-donation-title"
                className="font-heading text-lg font-bold text-[#052E16]"
              >
                Edit Donation ({editingDonation.id})
              </h3>
              <button
                type="button"
                disabled={isSavingEdit}
                onClick={() => setEditingDonation(null)}
                aria-label="Close edit modal"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 text-[#6B7280] hover:bg-gray-100"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#1F2937]">
                  Food Title
                </label>
                <input
                  type="text"
                  value={editValues.foodTitle}
                  onChange={(e) =>
                    setEditValues((prev) => ({
                      ...prev,
                      foodTitle: e.target.value,
                    }))
                  }
                  className="min-h-[42px] w-full rounded-xl border border-gray-200 px-3.5 py-2 text-sm focus:border-[#10B981] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#1F2937]">
                    Category
                  </label>
                  <select
                    value={editValues.category}
                    onChange={(e) =>
                      setEditValues((prev) => ({
                        ...prev,
                        category: e.target.value,
                      }))
                    }
                    className="min-h-[42px] w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:border-[#10B981] focus:outline-none"
                  >
                    {FOOD_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#1F2937]">
                    Quantity
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={editValues.quantity}
                    onChange={(e) =>
                      setEditValues((prev) => ({
                        ...prev,
                        quantity: e.target.value,
                      }))
                    }
                    className="min-h-[42px] w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:border-[#10B981] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#1F2937]">
                    Unit
                  </label>
                  <select
                    value={editValues.quantityLabel}
                    onChange={(e) =>
                      setEditValues((prev) => ({
                        ...prev,
                        quantityLabel: e.target.value,
                      }))
                    }
                    className="min-h-[42px] w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:border-[#10B981] focus:outline-none"
                  >
                    {QUANTITY_LABELS.map((lbl) => (
                      <option key={lbl} value={lbl}>
                        {lbl}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#1F2937]">
                  Pickup Deadline
                </label>
                <input
                  type="datetime-local"
                  value={editValues.pickupDeadline}
                  onChange={(e) =>
                    setEditValues((prev) => ({
                      ...prev,
                      pickupDeadline: e.target.value,
                    }))
                  }
                  className="min-h-[42px] w-full rounded-xl border border-gray-200 px-3.5 py-2 text-sm focus:border-[#10B981] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#1F2937]">
                  Pickup Instructions
                </label>
                <input
                  type="text"
                  value={editValues.pickupInstructions}
                  onChange={(e) =>
                    setEditValues((prev) => ({
                      ...prev,
                      pickupInstructions: e.target.value,
                    }))
                  }
                  className="min-h-[42px] w-full rounded-xl border border-gray-200 px-3.5 py-2 text-sm focus:border-[#10B981] focus:outline-none"
                />
              </div>

              {editError && (
                <p role="alert" className="text-xs font-medium text-red-600">
                  {editError}
                </p>
              )}
            </div>

            <div className="mt-6 flex justify-end gap-2.5 border-t border-gray-100 pt-4">
              <button
                type="button"
                disabled={isSavingEdit}
                onClick={() => setEditingDonation(null)}
                className="rounded-xl border border-gray-200 px-4 py-2 text-xs font-semibold text-[#4B5563] hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSavingEdit}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#166534] px-5 py-2 text-xs font-semibold text-white hover:bg-[#052E16]"
              >
                {isSavingEdit && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>Save Changes</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Cancel Confirmation Modal */}
      {cancellingDonation && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cancel-donation-title"
        >
          <div
            aria-hidden="true"
            onClick={() => !isCancelling && setCancellingDonation(null)}
            className="fixed inset-0 bg-[#052E16]/60 backdrop-blur-sm"
          />
          <div className="relative z-10 w-full max-w-md rounded-3xl border border-red-200 bg-white p-6 shadow-2xl">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                <AlertTriangle className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3
                  id="cancel-donation-title"
                  className="font-heading text-lg font-bold text-[#052E16]"
                >
                  Cancel Donation?
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#6B7280]">
                  Are you sure you want to cancel{' '}
                  <strong className="text-[#052E16]">
                    {cancellingDonation.foodTitle}
                  </strong>
                  ? This action cannot be undone.
                </p>
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="cancelReason"
                className="mb-1 block text-xs font-semibold text-[#1F2937]"
              >
                Reason for cancellation (optional)
              </label>
              <input
                id="cancelReason"
                type="text"
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                placeholder="e.g. Consumed internally or kitchen closed early"
                className="min-h-[42px] w-full rounded-xl border border-gray-200 px-3.5 py-2 text-sm focus:border-red-400 focus:outline-none"
              />
            </div>

            <div className="mt-6 flex justify-end gap-2.5">
              <button
                type="button"
                disabled={isCancelling}
                onClick={() => {
                  setCancellingDonation(null);
                  setCancelReason('');
                }}
                className="rounded-xl border border-gray-200 px-4 py-2 text-xs font-semibold text-[#4B5563] hover:bg-gray-50"
              >
                Keep Donation
              </button>
              <button
                type="button"
                disabled={isCancelling}
                onClick={handleConfirmCancel}
                className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700"
              >
                {isCancelling && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>Confirm Cancel</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </KitchenLayout>
  );
}
