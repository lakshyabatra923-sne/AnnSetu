import React from 'react';

/**
 * Skeleton loaders for Kitchen dashboard cards, charts, and donation lists.
 */
export function LoadingSkeleton({ variant = 'dashboard' }) {
  if (variant === 'cards') {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((idx) => (
          <div
            key={idx}
            className="animate-pulse overflow-hidden rounded-2xl border border-gray-200/80 bg-white p-5 shadow-soft"
          >
            <div className="h-40 w-full rounded-xl bg-gray-200/80" />
            <div className="mt-4 h-5 w-3/4 rounded-lg bg-gray-200/80" />
            <div className="mt-2 h-4 w-1/2 rounded-lg bg-gray-100" />
            <div className="mt-4 flex gap-2">
              <div className="h-9 flex-1 rounded-xl bg-gray-100" />
              <div className="h-9 w-24 rounded-xl bg-gray-200/70" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (variant === 'profile') {
    return (
      <div className="animate-pulse space-y-6">
        <div className="h-40 rounded-2xl border border-gray-200/80 bg-white p-6" />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="h-80 rounded-2xl border border-gray-200/80 bg-white p-6 lg:col-span-2" />
          <div className="h-80 rounded-2xl border border-gray-200/80 bg-white p-6" />
        </div>
      </div>
    );
  }

  return (
    <div className="animate-pulse space-y-6">
      <div className="h-32 rounded-2xl border border-gray-200/80 bg-white p-6" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {[1, 2, 3, 4, 5, 6].map((idx) => (
          <div
            key={idx}
            className="h-28 rounded-2xl border border-gray-200/80 bg-white p-4"
          />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="h-72 rounded-2xl border border-gray-200/80 bg-white p-6" />
        <div className="h-72 rounded-2xl border border-gray-200/80 bg-white p-6" />
      </div>
    </div>
  );
}
