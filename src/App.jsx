import React, { useEffect, useState } from 'react';
import {
  BrowserRouter,
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { RoutePlaceholderPage } from './pages/RoutePlaceholderPage';
import { KitchenDashboardPage } from './pages/kitchen/KitchenDashboardPage';
import { PostFoodPage } from './pages/kitchen/PostFoodPage';
import { MyDonationsPage } from './pages/kitchen/MyDonationsPage';
import { ProfileSettingsPage } from './pages/kitchen/ProfileSettingsPage';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { KitchenProvider } from './context/KitchenContext';
import { getVerifiedSession } from './services/authService';
import { ROUTES } from './constants/routes';
import { USER_ROLES } from './constants/roles';

/**
 * Resets viewport scroll position on route transitions so new pages open at the top.
 */
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

/**
 * Shared Kitchen Portal shell keeping KitchenProvider state alive across
 * Dashboard, Post Food, My Donations, and Profile Settings routes.
 */
function KitchenPortalOutlet({ session }) {
  return (
    <ProtectedRoute
      session={session}
      requiredRole={USER_ROLES.KITCHEN_ADMIN}
    >
      <KitchenProvider session={session}>
        <Outlet />
      </KitchenProvider>
    </ProtectedRoute>
  );
}

export function App() {
  const [verifiedSession, setVerifiedSession] = useState(null);

  useEffect(() => {
    let active = true;
    getVerifiedSession().then((session) => {
      if (active && session) {
        setVerifiedSession(session);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const handleSignOut = () => {
    setVerifiedSession(null);
  };

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path={ROUTES.HOME} element={<LandingPage />} />

          <Route
            path={ROUTES.LOGIN}
            element={<LoginPage onAuthenticated={setVerifiedSession} />}
          />

          <Route path={ROUTES.REGISTER} element={<RegisterPage />} />

          <Route
            path={ROUTES.FORGOT_PASSWORD}
            element={
              <RoutePlaceholderPage
                badge="Password Recovery"
                title="Reset Your Password"
                description="Password recovery flow will send a Supabase / Express verification link once backend auth is connected."
              />
            }
          />

          {/* Protected Kitchen Admin Portal */}
          <Route element={<KitchenPortalOutlet session={verifiedSession} />}>
            <Route
              path={ROUTES.KITCHEN_DASHBOARD}
              element={<KitchenDashboardPage onSignOut={handleSignOut} />}
            />
            <Route
              path={ROUTES.KITCHEN_POST_FOOD}
              element={<PostFoodPage onSignOut={handleSignOut} />}
            />
            <Route
              path={ROUTES.KITCHEN_DONATIONS}
              element={<MyDonationsPage onSignOut={handleSignOut} />}
            />
            <Route
              path={ROUTES.KITCHEN_PROFILE}
              element={<ProfileSettingsPage onSignOut={handleSignOut} />}
            />
          </Route>

          <Route
            path={ROUTES.NGO_DASHBOARD}
            element={
              <ProtectedRoute
                session={verifiedSession}
                requiredRole={USER_ROLES.NGO_ADMIN}
              >
                <RoutePlaceholderPage
                  isProtected
                  badge="Verified NGO Admin"
                  title="NGO Admin Dashboard"
                  description="Protected route placeholder for NGO Admin food discovery, claims, and collection tracking."
                />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to={ROUTES.LOGIN} replace />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
