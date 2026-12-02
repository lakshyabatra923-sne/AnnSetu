import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, CheckCheck, Check, Utensils } from 'lucide-react';
import { useKitchen } from '../../context/KitchenContext';
import { ROUTES } from '../../constants/routes';
import { formatRelativeTime } from '../../utils/kitchenFormatters';
import { EmptyState } from './EmptyState';

/**
 * Interactive Notification Bell & Dropdown for Kitchen Portal events
 * (e.g. NGO claims, pickup reminders, verified handovers).
 */
export function NotificationDropdown() {
  const navigate = useNavigate();
  const {
    notifications,
    unreadNotificationCount,
    markNotificationRead,
    markAllNotificationsRead,
  } = useKitchen();

  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleOutsideClick = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleNotificationClick = async (notification) => {
    if (!notification.read) {
      await markNotificationRead(notification.id);
    }
    setIsOpen(false);
    if (notification.donationId) {
      navigate(
        `${ROUTES.KITCHEN_DONATIONS}?highlight=${encodeURIComponent(
          notification.donationId
        )}`
      );
    } else {
      navigate(ROUTES.KITCHEN_DONATIONS);
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label={`Notifications${
          unreadNotificationCount > 0
            ? `, ${unreadNotificationCount} unread`
            : ''
        }`}
        className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-[#1F2937] transition-colors hover:border-[#10B981]/50 hover:bg-[#F8FAF9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
      >
        <Bell className="h-[18px] w-[18px]" aria-hidden="true" />
        {unreadNotificationCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-orange-500 px-1 text-[10px] font-bold text-white ring-2 ring-white">
            {unreadNotificationCount > 9 ? '9+' : unreadNotificationCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            role="region"
            aria-label="Kitchen notifications"
            className="absolute right-0 z-50 mt-2.5 w-[min(92vw,390px)] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-card"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
              <div>
                <h3 className="font-heading text-sm font-bold text-[#052E16]">
                  Notifications
                </h3>
                <p className="text-[11px] text-[#6B7280]">
                  {unreadNotificationCount > 0
                    ? `${unreadNotificationCount} unread update${
                        unreadNotificationCount === 1 ? '' : 's'
                      }`
                    : 'All caught up'}
                </p>
              </div>

              {unreadNotificationCount > 0 && (
                <button
                  type="button"
                  onClick={markAllNotificationsRead}
                  className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-[#166534] transition-colors hover:bg-[#ECFDF5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
                >
                  <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Mark All as Read</span>
                </button>
              )}
            </div>

            {/* Notification List */}
            <div className="max-h-[380px] overflow-y-auto divide-y divide-gray-100">
              {notifications.length === 0 ? (
                <div className="p-4">
                  <EmptyState
                    compact
                    icon={Bell}
                    title="No notifications yet"
                    description="You will be alerted here when verified NGOs claim your surplus food."
                  />
                </div>
              ) : (
                notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`group flex items-start gap-3 px-4 py-3.5 transition-colors hover:bg-[#F8FAF9] ${
                      notification.read ? 'bg-white' : 'bg-[#ECFDF5]/45'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleNotificationClick(notification)}
                      className="flex min-w-0 flex-1 items-start gap-3 text-left focus:outline-none"
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${
                          notification.read
                            ? 'bg-gray-300'
                            : 'bg-[#10B981] ring-4 ring-[#10B981]/15'
                        }`}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="truncate font-heading text-xs font-bold text-[#052E16]">
                            {notification.title}
                          </p>
                          <span className="shrink-0 text-[11px] text-[#6B7280]">
                            {formatRelativeTime(notification.createdAt)}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                          {notification.message}
                        </p>
                        {notification.donationName && (
                          <span className="mt-2 inline-flex max-w-full items-center gap-1 rounded-md bg-white px-2 py-0.5 text-[11px] font-medium text-[#166534] ring-1 ring-[#166534]/15">
                            <Utensils className="h-3 w-3 shrink-0" aria-hidden="true" />
                            <span className="truncate">{notification.donationName}</span>
                          </span>
                        )}
                      </div>
                    </button>

                    {!notification.read && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          markNotificationRead(notification.id);
                        }}
                        title="Mark as Read"
                        aria-label="Mark as Read"
                        className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-gray-200 bg-white text-[#166534] transition-colors hover:border-[#10B981] hover:bg-[#ECFDF5]"
                      >
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
