import React from 'react';

/**
 * Custom Annsetu brand mark combining a food bowl, fresh leaf, and helping hands.
 */
export function AnnsetuLogo({ variant = 'light', size = 'md' }) {
  const isLight = variant === 'light';
  const iconSize = size === 'sm' ? 'h-9 w-9' : 'h-11 w-11';
  const textSize = size === 'sm' ? 'text-lg' : 'text-xl';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div
        className={`${iconSize} flex items-center justify-center rounded-xl ${
          isLight
            ? 'bg-white/15 ring-1 ring-white/25 backdrop-blur-sm'
            : 'bg-[#166534] shadow-soft'
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-7 w-7"
        >
          {/* Fresh leaf rising from the bowl */}
          <path
            d="M24 8C24 8 31.5 9.5 32.5 16.5C27.5 17.5 23.5 14 24 8Z"
            fill="#10B981"
          />
          <path
            d="M24 10C21 12.5 18.5 15 19 18.5C21.5 18.5 23.5 16.5 24 10Z"
            fill="#6EE7B7"
          />
          {/* Food bowl */}
          <path
            d="M13 22H35C35 28.075 30.075 33 24 33C17.925 33 13 28.075 13 22Z"
            fill="#FFFFFF"
            fillOpacity="0.95"
          />
          <path
            d="M11.5 21.5H36.5"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Helping hands cradling the bowl */}
          <path
            d="M8.5 28.5C10.5 34.5 15.8 38.5 22.2 39.2"
            stroke="#6EE7B7"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M39.5 28.5C37.5 34.5 32.2 38.5 25.8 39.2"
            stroke="#10B981"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`font-heading ${textSize} font-bold tracking-wider ${
            isLight ? 'text-white' : 'text-[#052E16]'
          }`}
        >
          ANNSETU
        </span>
        <span
          className={`mt-1 text-[11px] font-medium tracking-wide ${
            isLight ? 'text-emerald-200/90' : 'text-[#166534]'
          }`}
        >
          Food Rescue Network
        </span>
      </div>
    </div>
  );
}
