import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Plus,
  PackageCheck,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Layers,
  ArrowRight,
  PlusCircle,
  ClipboardList,
  UserCog,
  HandHeart,
  Sparkles,
  Truck,
} from 'lucide-react';
import { ROUTES } from '../../constants/routes';
import { DONATION_STATUSES } from '../../data/kitchenMockData';
import { useKitchen } from '../../context/KitchenContext';
import { getDeadlineCountdown } from '../../utils/kitchenFormatters';
import { KitchenLayout } from '../../components/kitchen/KitchenLayout';
import { LoadingSkeleton } from '../../components/kitchen/LoadingSkeleton';
import { StatsCard } from '../../components/kitchen/StatsCard';
import { ImpactCard } from '../../components/kitchen/ImpactCard';
import { DonationChart } from '../../components/kitchen/DonationChart';
import { DonationTable } from '../../components/kitchen/DonationTable';
import { DonationDetailsModal } from '../../components/kitchen/DonationDetailsModal';
import { EmptyState } from '../../components/kitchen/EmptyState';
import { StatusBadge } from '../../components/kitchen/StatusBadge';

const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Post Food',
    description: 'Share surplus meal details, pickup window, and safety checklist.',
    icon: PlusCircle,
  },
  {
    step: '02',
    title: 'NGO Claims',
    description: 'Verified local NGOs discover and claim available portions.',
    icon: HandHeart,
  },
  {
    step: '03',
    title: 'Food Pickup',
    description: 'NGO volunteer collects food before deadline with OTP handover.',
    icon: Truck,
  },
  {
    step: '04',
    title: 'Impact Created',
    description: 'Collected meals update your verified redistribution impact.',
    icon: Sparkles,
  },
];

/**
 * Kitchen Portal Dashboard providing overview stats, urgent pickup alerts,
 * verified impact metrics, Recharts analytics, donation journey, and recent donations.
 */
export function KitchenDashboardPage({ onSignOut }) {
  const navigate = useNavigate();
  const { profile, donations, analytics, isLoading, error, refreshKitchenData } =
    useKitchen();

  const [selectedDonation, setSelectedDonation] = useState(null);
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const urgentPickups = useMemo(() => {
    const threeHoursMs = 3 * 60 * 60 * 1000;
    return donations
      .filter((item) => {
        if (
          item.status !== DONATION_STATUSES.AVAILABLE &&
          item.status !== DONATION_STATUSES.CLAIMED
        ) {
          return false;
        }
        const remaining = new Date(item.pickupDeadline).getTime() - nowMs;
        return remaining > 0 && remaining <= threeHoursMs;
      })
      .sort(
        (a, b) =>
          new Date(a.pickupDeadline).getTime() -
          new Date(b.pickupDeadline).getTime()
      );
  }, [donations, nowMs]);

  const recentDonations = useMemo(() => donations.slice(0, 5), [donations]);

  const kitchenName =
    profile?.organizationName || 'Annapurna Central Hostel Kitchen';

  return (
    <KitchenLayout pageTitle="Dashboard" onSignOut={onSignOut}>
      {isLoading ? (
        <LoadingSkeleton variant="dashboard" />
      ) : error ? (
        <EmptyState
          icon={AlertTriangle}
          title="Unable to load dashboard"
          description={error}
          actionLabel="Retry"
          onAction={refreshKitchenData}
        />
      ) : (
        <div className="space-y-6">
          {/* Welcome Banner */}
          <section className="relative overflow-hidden rounded-3xl border border-[#166534]/15 bg-gradient-to-br from-[#166534] via-[#14532D] to-[#052E16] p-6 text-white shadow-card sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#10B981]/20 blur-3xl"
            />
            <div className="relative flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
              <div>
                <h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                  Welcome back, {kitchenName}!
                </h2>
                <p className="mt-1.5 max-w-2xl text-sm text-emerald-100/90 sm:text-base">
                  Turn surplus food into meaningful impact. Every meal matters.
                </p>
              </div>

              <Link
                to={ROUTES.KITCHEN_POST_FOOD}
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-2xl bg-[#10B981] px-6 py-3 font-heading text-sm font-bold text-[#052E16] shadow-soft transition-all hover:-translate-y-0.5 hover:bg-emerald-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Plus className="h-5 w-5" aria-hidden="true" />
                <span>Post Surplus Food</span>
              </Link>
            </div>
          </section>

          {/* Statistics Cards */}
          <section aria-label="Donation statistics">
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
              <StatsCard
                label="Total Donations"
                value={analytics.counts.total}
                icon={Layers}
                tone="forest"
                onClick={() => navigate(ROUTES.KITCHEN_DONATIONS)}
              />
              <StatsCard
                label="Available Donations"
                value={analytics.counts.available}
                icon={PackageCheck}
                tone="green"
                onClick={() =>
                  navigate(`${ROUTES.KITCHEN_DONATIONS}?status=available`)
                }
              />
              <StatsCard
                label="Claimed Donations"
                value={analytics.counts.claimed}
                icon={Clock}
                tone="blue"
                onClick={() =>
                  navigate(`${ROUTES.KITCHEN_DONATIONS}?status=claimed`)
                }
              />
              <StatsCard
                label="Collected Donations"
                value={analytics.counts.collected}
                icon={CheckCircle2}
                tone="teal"
                onClick={() =>
                  navigate(`${ROUTES.KITCHEN_DONATIONS}?status=collected`)
                }
              />
              <StatsCard
                label="Cancelled Donations"
                value={analytics.counts.cancelled}
                icon={XCircle}
                tone="red"
                onClick={() =>
                  navigate(`${ROUTES.KITCHEN_DONATIONS}?status=cancelled`)
                }
              />
              <StatsCard
                label="Expired Donations"
                value={analytics.counts.expired}
                icon={AlertTriangle}
                tone="gray"
                onClick={() =>
                  navigate(`${ROUTES.KITCHEN_DONATIONS}?status=expired`)
                }
              />
            </div>
          </section>

          {/* Quick Actions */}
          <section
            aria-label="Quick actions"
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
          >
            {[
              {
                label: 'Post New Food',
                desc: 'Publish a surplus batch',
                to: ROUTES.KITCHEN_POST_FOOD,
                icon: PlusCircle,
              },
              {
                label: 'View Active Donations',
                desc: `${analytics.counts.available} awaiting NGO claim`,
                to: `${ROUTES.KITCHEN_DONATIONS}?status=available`,
                icon: PackageCheck,
              },
              {
                label: 'View Claimed Donations',
                desc: `${analytics.counts.claimed} scheduled for pickup`,
                to: `${ROUTES.KITCHEN_DONATIONS}?status=claimed`,
                icon: ClipboardList,
              },
              {
                label: 'Update Profile',
                desc: 'Manage address & contacts',
                to: ROUTES.KITCHEN_PROFILE,
                icon: UserCog,
              },
            ].map((action) => {
              const Icon = action.icon;
              return (
                <Link
                  key={action.label}
                  to={action.to}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-gray-200/80 bg-white p-4 shadow-soft transition-all hover:-translate-y-0.5 hover:border-[#10B981]/50 hover:shadow-card"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#166534] transition-colors group-hover:bg-[#166534] group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-heading text-sm font-bold text-[#052E16]">
                        {action.label}
                      </p>
                      <p className="text-xs text-[#6B7280]">{action.desc}</p>
                    </div>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[#6B7280] transition-transform group-hover:translate-x-0.5 group-hover:text-[#166534]"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </section>

          {/* Urgent Pickup Alerts */}
          <section
            aria-labelledby="urgent-alerts-heading"
            className="rounded-2xl border border-orange-200/80 bg-white p-5 shadow-soft sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50 text-orange-600 ring-1 ring-orange-200">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2
                    id="urgent-alerts-heading"
                    className="font-heading text-base font-bold text-[#052E16] sm:text-lg"
                  >
                    Urgent Pickup Alerts
                  </h2>
                  <p className="text-xs text-[#6B7280]">
                    Available or claimed donations approaching their pickup deadline
                  </p>
                </div>
              </div>

              <Link
                to={`${ROUTES.KITCHEN_DONATIONS}?sort=deadline`}
                className="text-xs font-semibold text-[#166534] hover:underline"
              >
                Prioritise by deadline
              </Link>
            </div>

            {urgentPickups.length === 0 ? (
              <div className="mt-4">
                <EmptyState
                  compact
                  icon={Clock}
                  title="No urgent pickups right now"
                  description="All active donations currently have comfortable pickup windows."
                  actionLabel="View Active Donations"
                  actionTo={`${ROUTES.KITCHEN_DONATIONS}?status=available`}
                />
              </div>
            ) : (
              <div className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-2">
                {urgentPickups.map((item) => {
                  const countdown = getDeadlineCountdown(
                    item.pickupDeadline,
                    nowMs
                  );
                  const isCritical = countdown.urgency === 'critical';

                  return (
                    <div
                      key={item.id}
                      className={`flex flex-col justify-between gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center ${
                        isCritical
                          ? 'border-red-200 bg-red-50/50'
                          : 'border-orange-200 bg-orange-50/50'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <StatusBadge status={item.status} />
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold tabular-nums ${
                              isCritical
                                ? 'bg-red-600 text-white'
                                : 'bg-orange-500 text-white'
                            }`}
                          >
                            <Clock className="h-3 w-3" aria-hidden="true" />
                            {countdown.label}
                          </span>
                        </div>
                        <p className="mt-2 truncate font-heading text-sm font-bold text-[#052E16]">
                          {item.foodTitle}
                        </p>
                        <p className="mt-0.5 text-xs text-[#6B7280]">
                          {item.quantity} {item.quantityLabel} •{' '}
                          {item.assignedNgo
                            ? `Claimed by ${item.assignedNgo.name}`
                            : 'Awaiting NGO claim'}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedDonation(item)}
                        className="inline-flex min-h-[38px] shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#052E16] hover:border-[#10B981] hover:bg-[#ECFDF5]"
                      >
                        View Details
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Your Impact Overview */}
          <ImpactCard impact={analytics.impact} />

          {/* Analytics Charts */}
          <DonationChart analytics={analytics} />

          {/* Food Donation Journey */}
          <section
            aria-labelledby="donation-journey-heading"
            className="rounded-2xl border border-[#166534]/12 bg-white p-5 shadow-soft sm:p-6"
          >
            <h2
              id="donation-journey-heading"
              className="font-heading text-base font-bold text-[#052E16] sm:text-lg"
            >
              Food Donation Journey
            </h2>
            <p className="mt-0.5 text-xs text-[#6B7280]">
              How every surplus post moves from your kitchen to community meals
            </p>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {JOURNEY_STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="rounded-2xl border border-gray-100 bg-[#F8FAF9] p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#166534]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="font-heading text-xs font-bold text-[#10B981]">
                        STEP {item.step}
                      </span>
                    </div>
                    <h3 className="mt-3 font-heading text-sm font-bold text-[#052E16]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#6B7280]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Recent Donations Table */}
          <section aria-labelledby="recent-donations-heading" className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2
                  id="recent-donations-heading"
                  className="font-heading text-lg font-bold text-[#052E16]"
                >
                  Recent Donations
                </h2>
                <p className="text-xs text-[#6B7280]">
                  Latest surplus food listings posted by your kitchen
                </p>
              </div>

              <Link
                to={ROUTES.KITCHEN_DONATIONS}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#166534]/20 bg-white px-4 py-2 text-xs font-semibold text-[#166534] shadow-sm transition-colors hover:bg-[#ECFDF5]"
              >
                <span>View All Donations</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            {recentDonations.length === 0 ? (
              <EmptyState
                icon={PackageCheck}
                title="No donations posted yet"
                description="Share your kitchen's first surplus meal batch so verified NGOs nearby can claim it."
                actionLabel="+ Post Surplus Food"
                actionTo={ROUTES.KITCHEN_POST_FOOD}
              />
            ) : (
              <DonationTable
                donations={recentDonations}
                onViewDetails={setSelectedDonation}
              />
            )}
          </section>
        </div>
      )}

      <DonationDetailsModal
        donation={selectedDonation}
        onClose={() => setSelectedDonation(null)}
      />
    </KitchenLayout>
  );
}
