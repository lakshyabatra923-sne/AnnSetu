import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { RegisterBrandPanel } from '../components/auth/RegisterBrandPanel';
import { RegisterForm } from '../components/auth/RegisterForm';
import { ROUTES } from '../constants/routes';
import { USER_ROLES } from '../constants/roles';

function resolveRoleFromQuery(roleParam) {
  if (!roleParam) return USER_ROLES.KITCHEN_ADMIN;
  const normalized = roleParam.trim().toLowerCase();
  if (normalized === 'ngo' || normalized === USER_ROLES.NGO_ADMIN) {
    return USER_ROLES.NGO_ADMIN;
  }
  return USER_ROLES.KITCHEN_ADMIN;
}

/**
 * Full-screen split-screen registration page for Annsetu:
 * - Desktop (lg+): 55% visual storytelling panel on the left, 45% multi-step form on the right.
 * - Mobile/Tablet: compact top branding header with multi-step registration form underneath.
 */
export function RegisterPage() {
  const [searchParams] = useSearchParams();
  const [selectedRole, setSelectedRole] = useState(() =>
    resolveRoleFromQuery(searchParams.get('role'))
  );

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="min-h-screen w-full bg-[#F8FAF5] lg:grid lg:grid-cols-[55%_45%]"
    >
      {/* Left 55%: Branding & Food Redistribution Storytelling */}
      <RegisterBrandPanel selectedRole={selectedRole} />

      {/* Right 45%: 3-Step Registration Form */}
      <section
        aria-label="Create your Annsetu account"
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

        {/* Centered Multi-Step Registration Form */}
        <div className="my-auto flex w-full justify-center py-6 lg:py-8">
          <RegisterForm
            selectedRole={selectedRole}
            onRoleChange={setSelectedRole}
          />
        </div>

        {/* Subtle bottom spacer for balanced vertical centering on desktop */}
        <div className="hidden h-6 lg:block" aria-hidden="true" />
      </section>
    </motion.main>
  );
}
