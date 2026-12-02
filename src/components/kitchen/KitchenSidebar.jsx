import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  PlusCircle,
  ClipboardList,
  UserCog,
  LogOut,
  X,
} from 'lucide-react';
import { AnnsetuLogo } from '../auth/AnnsetuLogo';
import { ROUTES } from '../../constants/routes';

const KITCHEN_NAV_ITEMS = [
  {
    to: ROUTES.KITCHEN_DASHBOARD,
    label: 'Dashboard',
    icon: LayoutDashboard,
  },
  {
    to: ROUTES.KITCHEN_POST_FOOD,
    label: 'Post Food',
    icon: PlusCircle,
  },
  {
    to: ROUTES.KITCHEN_DONATIONS,
    label: 'My Donations',
    icon: ClipboardList,
  },
  {
    to: ROUTES.KITCHEN_PROFILE,
    label: 'Profile Settings',
    icon: UserCog,
  },
];

function SidebarContent({ onNavigate, onSignOut, onCloseMobile }) {
  return (
    <div className="flex h-full flex-col justify-between bg-white px-4 py-5">
      <div>
        {/* Brand Header */}
        <div className="flex items-center justify-between px-2">
          <Link
            to={ROUTES.HOME}
            onClick={onNavigate}
            className="rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
            aria-label="Annsetu Home"
          >
            <AnnsetuLogo variant="dark" size="sm" />
          </Link>

          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation drawer"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 text-[#6B7280] hover:bg-gray-100 lg:hidden"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Kitchen Portal Label */}
        <div className="mt-5 px-2">
          <span className="inline-flex items-center gap-2 rounded-lg bg-[#ECFDF5] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#166534] ring-1 ring-[#10B981]/25">
            <span className="h-2 w-2 rounded-full bg-[#10B981]" aria-hidden="true" />
            Kitchen Portal
          </span>
        </div>

        {/* Navigation Links */}
        <nav aria-label="Kitchen navigation" className="mt-6 space-y-1.5">
          {KITCHEN_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `group flex min-h-[44px] items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] ${
                    isActive
                      ? 'bg-[#166534] text-white shadow-soft'
                      : 'text-[#4B5563] hover:bg-[#ECFDF5] hover:text-[#166534]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      className={`h-[18px] w-[18px] shrink-0 ${
                        isActive
                          ? 'text-emerald-200'
                          : 'text-[#6B7280] group-hover:text-[#166534]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Bottom Sign Out */}
      <div className="border-t border-gray-100 pt-4">
        <button
          type="button"
          onClick={onSignOut}
          className="flex min-h-[44px] w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
        >
          <LogOut className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
}

/**
 * Persistent desktop sidebar and collapsible mobile navigation drawer for Kitchen Portal.
 */
export function KitchenSidebar({ mobileOpen, onCloseMobile, onSignOut }) {
  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden border-r border-gray-200/80 lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-64">
        <SidebarContent onSignOut={onSignOut} />
      </aside>

      {/* Mobile Collapsible Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
              aria-hidden="true"
              className="fixed inset-0 bg-[#052E16]/50 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="relative z-10 h-full w-72 max-w-[85vw] border-r border-gray-200 bg-white shadow-2xl"
            >
              <SidebarContent
                onNavigate={onCloseMobile}
                onCloseMobile={onCloseMobile}
                onSignOut={() => {
                  onCloseMobile();
                  onSignOut();
                }}
              />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
