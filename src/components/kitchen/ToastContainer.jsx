import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useKitchen } from '../../context/KitchenContext';

const TOAST_STYLES = {
  success: {
    container: 'border-[#10B981]/35 bg-white text-[#052E16]',
    iconWrap: 'bg-[#ECFDF5] text-[#10B981]',
    Icon: CheckCircle2,
  },
  error: {
    container: 'border-red-200 bg-white text-red-900',
    iconWrap: 'bg-red-50 text-red-600',
    Icon: AlertCircle,
  },
  info: {
    container: 'border-blue-200 bg-white text-[#052E16]',
    iconWrap: 'bg-blue-50 text-blue-600',
    Icon: Info,
  },
};

/**
 * Floating toast notification stack for Kitchen portal actions.
 */
export function ToastContainer() {
  const { toasts, dismissToast } = useKitchen();

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-5 right-5 z-50 flex w-full max-w-sm flex-col gap-2.5 px-4 sm:px-0"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const style = TOAST_STYLES[toast.type] || TOAST_STYLES.success;
          const Icon = style.Icon;

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              role="status"
              className={`pointer-events-auto flex items-start gap-3 rounded-2xl border p-4 shadow-card ${style.container}`}
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${style.iconWrap}`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                {toast.title && (
                  <p className="font-heading text-sm font-semibold">
                    {toast.title}
                  </p>
                )}
                {toast.message && (
                  <p className="mt-0.5 text-xs leading-relaxed text-[#6B7280]">
                    {toast.message}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[#6B7280] transition-colors hover:bg-gray-100 hover:text-[#1F2937]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
