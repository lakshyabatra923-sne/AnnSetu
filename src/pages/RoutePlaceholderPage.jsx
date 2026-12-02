import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ShieldAlert } from 'lucide-react';
import { AnnsetuLogo } from '../components/auth/AnnsetuLogo';
import { ROUTES } from '../constants/routes';

/**
 * Lightweight route placeholder for routes outside the current login-page scope
 * (Landing, Register, Forgot Password, and protected Dashboard stubs).
 */
export function RoutePlaceholderPage({
  title,
  description,
  badge = 'Route Ready',
  isProtected = false,
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAF5] px-5 py-12 text-center">
      <div className="w-full max-w-md rounded-2xl border border-[#166534]/10 bg-white p-8 shadow-card">
        <div className="mb-6 flex justify-center">
          <AnnsetuLogo variant="dark" />
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-semibold text-[#166534] ring-1 ring-[#10B981]/30">
          {isProtected && <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />}
          {badge}
        </span>

        <h1 className="mt-4 font-heading text-2xl font-bold text-[#052E16]">
          {title}
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-[#6B7280]">
          {description}
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            to={ROUTES.LOGIN}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#166534] px-5 py-2.5 font-heading text-sm font-semibold text-white transition-colors hover:bg-[#052E16] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Go to Sign In</span>
          </Link>

          <Link
            to={ROUTES.HOME}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-[#1F2937] transition-colors hover:bg-[#F8FAF5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
          >
            <span>Home</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}
