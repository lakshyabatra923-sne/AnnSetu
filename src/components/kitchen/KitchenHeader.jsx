import React from 'react';
import { Link } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { useKitchen } from '../../context/KitchenContext';
import { ROUTES } from '../../constants/routes';
import { NotificationDropdown } from './NotificationDropdown';
import { VerifiedKitchenBadge } from './StatusBadge';

function getInitials(name = 'AK') {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return 'AK';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

/**
 * Top Kitchen Portal header with page title, demo/live indicator,
 * notification bell, organization name, profile avatar, and verification badge.
 */
export function KitchenHeader({ pageTitle, onOpenMobileMenu }) {
  const { profile, isDemoMode } = useKitchen();

  const organizationName =
    profile?.organizationName || 'Annapurna Central Hostel Kitchen';
  const initials = getInitials(organizationName);

  return (
    <header className="sticky top-0 z-20 border-b border-gray-200/80 bg-white/95 backdrop-blur-md">
      <div className="flex min-h-[68px] items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Left: Mobile Menu Toggle + Page Title */}
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-white text-[#1F2937] hover:bg-[#F8FAF9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="truncate font-heading text-lg font-bold text-[#052E16] sm:text-xl">
                {pageTitle}
              </h1>
              {isDemoMode ? (
                <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-800 ring-1 ring-amber-300/60">
                  Demo Mode
                </span>
              ) : (
                <span className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#166534] ring-1 ring-[#10B981]/30">
                  Live
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right: Notification Bell + Organization Summary */}
        <div className="flex items-center gap-3 sm:gap-4">
          <NotificationDropdown />

          <Link
            to={ROUTES.KITCHEN_PROFILE}
            className="flex items-center gap-3 rounded-xl border border-gray-200/80 bg-[#F8FAF9] py-1.5 pl-1.5 pr-3 transition-colors hover:border-[#10B981]/50 hover:bg-[#ECFDF5]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
          >
            {profile?.logoUrl ? (
              <img
                src={profile.logoUrl}
                alt={organizationName}
                className="h-9 w-9 rounded-lg object-cover ring-1 ring-[#166534]/15"
              />
            ) : (
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#166534] font-heading text-xs font-bold text-white">
                {initials}
              </span>
            )}

            <div className="hidden min-w-0 text-left sm:block">
              <p className="max-w-[190px] truncate font-heading text-xs font-bold text-[#052E16]">
                {organizationName}
              </p>
              <div className="mt-0.5">
                <VerifiedKitchenBadge isVerified={Boolean(profile?.isVerified)} />
              </div>
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
}
