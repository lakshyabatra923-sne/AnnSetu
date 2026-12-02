import { ROLE_DASHBOARD_MAP } from '../constants/roles';

const REMEMBERED_EMAIL_KEY = 'annsetu_remembered_email';
const AUTH_API_URL = import.meta.env.VITE_AUTH_API_URL?.trim() || '';

let externalAuthAdapter = null;

/**
 * Typed error returned by authService so UI components can render
 * actionable feedback without coupling to backend transport details.
 */
export class AuthServiceError extends Error {
  constructor(message, code = 'AUTH_ERROR', details = null) {
    super(message);
    this.name = 'AuthServiceError';
    this.code = code;
    this.details = details;
  }
}

/**
 * Allows the backend integration team to register a Supabase or Express auth adapter
 * without modifying any UI components.
 *
 * Expected adapter shape:
 * {
 *   login: async ({ email, password, requestedRole, rememberMe }) => ({
 *     user: { id, email, name },
 *     verifiedRole: 'kitchen_admin' | 'ngo_admin',
 *   }),
 *   register?: async (registrationPayload) => ({
 *     user: { id, email, name },
 *     verifiedRole: 'kitchen_admin' | 'ngo_admin',
 *     message?: string,
 *   }),
 *   getSession?: async () => ({ user, verifiedRole } | null),
 *   logout?: async () => void,
 * }
 */
export function registerAuthAdapter(adapter) {
  externalAuthAdapter = adapter;
}

/**
 * Reports whether a real backend authentication provider is currently connected.
 */
export function isAuthBackendConnected() {
  return Boolean(externalAuthAdapter || AUTH_API_URL);
}

/**
 * Reads only the non-sensitive remembered email address (never passwords or tokens).
 */
export function getRememberedEmail() {
  try {
    return window.localStorage.getItem(REMEMBERED_EMAIL_KEY) || '';
  } catch {
    return '';
  }
}

function updateRememberedEmail(email, rememberMe) {
  try {
    if (rememberMe && email) {
      window.localStorage.setItem(REMEMBERED_EMAIL_KEY, email);
    } else {
      window.localStorage.removeItem(REMEMBERED_EMAIL_KEY);
    }
  } catch {
    // Ignore storage access restrictions (e.g. private browsing modes).
  }
}

/**
 * Verifies that the backend-returned role is valid and matches the selected portal.
 * The client-side role selection never grants access on its own.
 */
function assertVerifiedRole(verifiedRole, requestedRole) {
  if (!verifiedRole || !ROLE_DASHBOARD_MAP[verifiedRole]) {
    throw new AuthServiceError(
      'Unable to verify your assigned account role. Please contact Annsetu support.',
      'UNVERIFIED_ROLE'
    );
  }

  if (requestedRole && verifiedRole !== requestedRole) {
    const expectedLabel =
      verifiedRole === 'kitchen_admin' ? 'Kitchen Admin' : 'NGO Admin';
    throw new AuthServiceError(
      `This account is registered as ${expectedLabel}. Please select ${expectedLabel} to sign in.`,
      'ROLE_MISMATCH',
      { verifiedRole }
    );
  }

  return verifiedRole;
}

/**
 * Authenticates a user via the configured backend adapter (Node.js/Express + Supabase).
 * Never fakes authentication or grants access without backend role verification.
 */
export async function loginWithCredentials({
  email,
  password,
  requestedRole,
  rememberMe = false,
}) {
  const normalizedEmail = email.trim().toLowerCase();

  if (!normalizedEmail || !password) {
    throw new AuthServiceError(
      'Email address and password are required.',
      'VALIDATION_ERROR'
    );
  }

  // Persist only the non-sensitive email convenience preference; never store passwords.
  updateRememberedEmail(normalizedEmail, rememberMe);

  // 1. Custom adapter (e.g. Supabase client + profile role lookup)
  if (externalAuthAdapter?.login) {
    const result = await externalAuthAdapter.login({
      email: normalizedEmail,
      password,
      requestedRole,
      rememberMe,
    });

    const verifiedRole = assertVerifiedRole(result?.verifiedRole, requestedRole);
    return {
      user: result.user,
      verifiedRole,
      redirectTo: ROLE_DASHBOARD_MAP[verifiedRole],
    };
  }

  // 2. REST API adapter (Node.js / Express backend)
  if (AUTH_API_URL) {
    let response;
    try {
      response = await fetch(`${AUTH_API_URL.replace(/\/$/, '')}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          email: normalizedEmail,
          password,
          requestedRole,
          rememberMe,
        }),
      });
    } catch {
      throw new AuthServiceError(
        'Unable to reach the authentication server. Please check your connection and try again.',
        'NETWORK_ERROR'
      );
    }

    const payload = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new AuthServiceError(
        payload?.message || 'Invalid email or password. Please try again.',
        payload?.code || 'INVALID_CREDENTIALS'
      );
    }

    const verifiedRole = assertVerifiedRole(
      payload?.verifiedRole || payload?.user?.role,
      requestedRole
    );

    return {
      user: payload.user,
      verifiedRole,
      redirectTo: ROLE_DASHBOARD_MAP[verifiedRole],
    };
  }

  // 3. Backend integration not yet connected — brief async tick for spinner feedback,
  //    then clearly inform the user rather than simulating fake access.
  await new Promise((resolve) => setTimeout(resolve, 450));

  throw new AuthServiceError(
    'Backend authentication (Node.js, Express & Supabase) is not connected yet. Sign-in and role verification will be enabled once integration is complete.',
    'AUTH_NOT_CONNECTED'
  );
}

/**
 * Registers a new Kitchen Admin or NGO Admin account via the configured backend adapter.
 * Never stores passwords locally or fakes account creation when backend APIs are disconnected.
 */
export async function registerAccount(registrationData) {
  const normalizedEmail = registrationData?.email?.trim().toLowerCase() || '';
  const fullName = registrationData?.fullName?.trim() || '';
  const mobileNumber = registrationData?.mobileNumber?.replace(/\D/g, '') || '';
  const role = registrationData?.role;
  const password = registrationData?.password || '';

  if (!fullName || !normalizedEmail || !mobileNumber || !role || !password) {
    throw new AuthServiceError(
      'Please complete all required registration fields before submitting.',
      'VALIDATION_ERROR'
    );
  }

  const payload = {
    role,
    personalDetails: {
      fullName,
      email: normalizedEmail,
      mobileNumber,
    },
    organisationDetails: registrationData.organisationDetails || {},
    password,
  };

  // 1. Custom adapter (e.g. Supabase client + onboarding profile creation)
  if (externalAuthAdapter?.register) {
    const result = await externalAuthAdapter.register(payload);
    return {
      user: result?.user || null,
      verifiedRole: result?.verifiedRole || role,
      message:
        result?.message ||
        'Account created successfully. Please check your email for verification.',
    };
  }

  // 2. REST API adapter (Node.js / Express backend)
  if (AUTH_API_URL) {
    let response;
    try {
      response = await fetch(`${AUTH_API_URL.replace(/\/$/, '')}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload),
      });
    } catch {
      throw new AuthServiceError(
        'Unable to reach the registration server. Please check your connection and try again.',
        'NETWORK_ERROR'
      );
    }

    const responseBody = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new AuthServiceError(
        responseBody?.message || 'Unable to complete registration. Please try again.',
        responseBody?.code || 'REGISTRATION_ERROR'
      );
    }

    return {
      user: responseBody?.user || null,
      verifiedRole: responseBody?.verifiedRole || responseBody?.user?.role || role,
      message:
        responseBody?.message ||
        'Account created successfully. Please verify your account to continue.',
    };
  }

  // 3. Backend integration not yet connected — brief async tick for loading feedback,
  //    then clearly inform the user rather than storing passwords or faking success.
  await new Promise((resolve) => setTimeout(resolve, 500));

  throw new AuthServiceError(
    'Backend onboarding APIs (Node.js, Express & Supabase) are not connected yet. Your registration details passed validation and will submit once API integration is complete.',
    'AUTH_NOT_CONNECTED'
  );
}

/**
 * Checks active verified session for protected dashboard routes.
 */
export async function getVerifiedSession() {
  if (externalAuthAdapter?.getSession) {
    return externalAuthAdapter.getSession();
  }
  return null;
}

export async function logoutSession() {
  if (externalAuthAdapter?.logout) {
    await externalAuthAdapter.logout();
  }
}

/**
 * Updates the authenticated user's password via the configured backend adapter.
 * Never stores passwords locally or fakes a password update when disconnected.
 */
export async function changeAccountPassword({ currentPassword, newPassword }) {
  if (!currentPassword || !newPassword) {
    throw new AuthServiceError(
      'Current password and new password are required.',
      'VALIDATION_ERROR'
    );
  }

  if (externalAuthAdapter?.changePassword) {
    return externalAuthAdapter.changePassword({ currentPassword, newPassword });
  }

  if (AUTH_API_URL) {
    let response;
    try {
      response = await fetch(`${AUTH_API_URL.replace(/\/$/, '')}/auth/change-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ currentPassword, newPassword }),
      });
    } catch {
      throw new AuthServiceError(
        'Unable to reach the authentication server. Please try again later.',
        'NETWORK_ERROR'
      );
    }

    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new AuthServiceError(
        payload?.message || 'Unable to update password. Please verify your current password.',
        payload?.code || 'PASSWORD_UPDATE_FAILED'
      );
    }

    return {
      message: payload?.message || 'Password updated successfully.',
    };
  }

  await new Promise((resolve) => setTimeout(resolve, 450));
  throw new AuthServiceError(
    'Password updates require a connected Supabase / Express backend. Please connect the auth backend to enable live password changes.',
    'AUTH_NOT_CONNECTED'
  );
}
