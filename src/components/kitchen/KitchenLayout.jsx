import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { KitchenSidebar } from './KitchenSidebar';
import { KitchenHeader } from './KitchenHeader';
import { ToastContainer } from './ToastContainer';
import { logoutSession } from '../../services/authService';
import { ROUTES } from '../../constants/routes';

/**
 * Shared layout shell for all authenticated Kitchen Portal pages.
 */
export function KitchenLayout({ pageTitle, onSignOut, children }) {
  const navigate = useNavigate();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const handleSignOut = async () => {
    await logoutSession();
    if (onSignOut) {
      onSignOut();
    }
    navigate(ROUTES.LOGIN, { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#F8FAF9] text-[#1F2937]">
      <KitchenSidebar
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        onSignOut={handleSignOut}
      />

      <div className="flex min-h-screen flex-col lg:pl-64">
        <KitchenHeader
          pageTitle={pageTitle}
          onOpenMobileMenu={() => setMobileSidebarOpen(true)}
        />

        <motion.main
          key={pageTitle}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-7"
        >
          {children}
        </motion.main>
      </div>

      <ToastContainer />
    </div>
  );
}
