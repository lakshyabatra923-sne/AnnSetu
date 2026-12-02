import React from 'react';
import { motion } from 'framer-motion';
import { ChefHat, HandHeart, Check } from 'lucide-react';
import { ROLE_OPTIONS, USER_ROLES } from '../../constants/roles';

const ROLE_ICONS = {
  [USER_ROLES.KITCHEN_ADMIN]: ChefHat,
  [USER_ROLES.NGO_ADMIN]: HandHeart,
};

/**
 * Accessible horizontal role selector for Kitchen Admin and NGO Admin accounts.
 * Note: Selecting a role here sets the intended portal context; actual authorization
 * is always verified by the backend / Supabase Auth upon login.
 */
export function RoleSelector({
  selectedRole,
  onSelectRole,
  disabled = false,
  label = 'Sign in as',
}) {
  const handleKeyDown = (event, currentIndex) => {
    if (disabled) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      const next = ROLE_OPTIONS[(currentIndex + 1) % ROLE_OPTIONS.length];
      onSelectRole(next.id);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      const prev =
        ROLE_OPTIONS[(currentIndex - 1 + ROLE_OPTIONS.length) % ROLE_OPTIONS.length];
      onSelectRole(prev.id);
    }
  };

  return (
    <div>
      <p
        id="role-selector-label"
        className="mb-2.5 text-sm font-semibold text-[#1F2937]"
      >
        {label}
      </p>

      <div
        role="radiogroup"
        aria-labelledby="role-selector-label"
        className="grid grid-cols-1 gap-3 min-[380px]:grid-cols-2"
      >
        {ROLE_OPTIONS.map((role, index) => {
          const isSelected = selectedRole === role.id;
          const Icon = ROLE_ICONS[role.id];

          return (
            <motion.button
              key={role.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={disabled}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => onSelectRole(role.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              whileTap={disabled ? undefined : { scale: 0.985 }}
              className={`relative flex min-h-[84px] w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 ${
                isSelected
                  ? 'border-[#10B981] bg-[#ECFDF5] shadow-emeraldGlow'
                  : 'border-gray-200 bg-white hover:border-[#10B981]/50 hover:bg-[#F8FAF5]'
              }`}
            >
              {/* Role Icon */}
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors duration-200 ${
                  isSelected
                    ? 'bg-[#166534] text-white'
                    : 'bg-[#F8FAF5] text-[#166534] ring-1 ring-gray-200/80'
                }`}
                aria-hidden="true"
              >
                <Icon className="h-5 w-5" />
              </span>

              {/* Role Title & Description */}
              <span className="min-w-0 flex-1 pr-5">
                <span
                  className={`block font-heading text-sm font-semibold leading-tight ${
                    isSelected ? 'text-[#052E16]' : 'text-[#1F2937]'
                  }`}
                >
                  {role.label}
                </span>
                <span className="mt-1 block text-xs leading-snug text-[#6B7280]">
                  {role.description}
                </span>
              </span>

              {/* Selected Checkmark */}
              <span
                aria-hidden="true"
                className={`absolute right-2.5 top-2.5 flex h-5 w-5 items-center justify-center rounded-full transition-all duration-200 ${
                  isSelected
                    ? 'scale-100 bg-[#10B981] text-white opacity-100'
                    : 'scale-75 bg-gray-100 text-transparent opacity-0'
                }`}
              >
                <Check className="h-3 w-3 stroke-[3]" />
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
