import React from 'react';
import { Navigate } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';

/**
 * Protects role-specific portals so only authenticated sessions with the matching
 * verified role can enter. UI role selection alone never grants access.
 */
export function ProtectedRoute({ session, requiredRole, children }) {
  if (!session || session.verifiedRole !== requiredRole) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  return children;
}
