import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { BrandPanel } from '../components/auth/BrandPanel';
import { LoginForm } from '../components/auth/LoginForm';
import { ROUTES } from '../constants/routes';

/**
 * Full-screen split-screen login page for Annsetu:
 * - Desktop (lg+): 55% visual storytelling panel on the left, 45% login form on the right.
 * - Mobile/Tablet: compact top branding header with login form underneath.
 */
export function LoginPage({ onAuthenticated }) {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="min-h-screen w-full overflow-x-clip bg-[#F8FAF5] lg:grid lg:grid-cols-[55%_45%]"
    >
      {/* Left 55%: Branding & Visual Storytelling */}
      <BrandPanel />

      {/* Right 45%: Login Form */}
      <section
        aria-label="Sign in to Annsetu"
        className="flex flex-col justify-between bg-[#F8FAF5] px-5 py-6 sm:px-10 sm:py-8 lg:min-h-screen lg:px-12 lg:py-9"
      >
        {/* Top Right Navigation */}
        <div className="flex justify-end">
          <Link
            to={ROUTES.HOME}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium text-[#166534] transition-colors hover:bg-[#166534]/10 hover:text-[#052E16] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Centered Login Form */}
        <div className="my-auto flex w-full justify-center py-6 lg:py-8">
          <LoginForm onAuthenticated={onAuthenticated} />
        </div>

        {/* Subtle bottom spacer for balanced vertical centering on desktop */}
        <div className="hidden h-6 lg:block" aria-hidden="true" />
      </section>
    </motion.main>
  );
}
