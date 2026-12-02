import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  ShieldCheck,
  AlertCircle,
  Info,
  Loader2,
  ArrowRight,
  UserPlus,
} from 'lucide-react';
import { RoleSelector } from './RoleSelector';
import { PasswordInput } from './PasswordInput';
import { ROLE_OPTIONS, USER_ROLES } from '../../constants/roles';
import { ROUTES } from '../../constants/routes';
import {
  AuthServiceError,
  getRememberedEmail,
  isAuthBackendConnected,
  loginWithCredentials,
} from '../../services/authService';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateEmail(value) {
  const trimmed = value.trim();
  if (!trimmed) {
    return 'Email address is required.';
  }
  if (!EMAIL_REGEX.test(trimmed)) {
    return 'Please enter a valid email address.';
  }
  return '';
}

function validatePassword(value) {
  if (!value) {
    return 'Password is required.';
  }
  return '';
}

function resolveRoleFromQuery(roleParam) {
  if (!roleParam) return null;
  const normalized = roleParam.trim().toLowerCase();
  if (normalized === 'kitchen' || normalized === USER_ROLES.KITCHEN_ADMIN) {
    return USER_ROLES.KITCHEN_ADMIN;
  }
  if (normalized === 'ngo' || normalized === USER_ROLES.NGO_ADMIN) {
    return USER_ROLES.NGO_ADMIN;
  }
  return null;
}

/**
 * Centered login form with role selection, field validation, and backend-ready auth handling.
 */
export function LoginForm({ onAuthenticated }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const queryRole = resolveRoleFromQuery(searchParams.get('role'));

  const [selectedRole, setSelectedRole] = useState(
    () => queryRole || USER_ROLES.KITCHEN_ADMIN
  );

  // Sync UI convenience preselection when navigating via /login?role=kitchen or /login?role=ngo.
  useEffect(() => {
    if (queryRole) {
      setSelectedRole(queryRole);
    }
  }, [queryRole]);
  const [email, setEmail] = useState(() => getRememberedEmail());
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(() => Boolean(getRememberedEmail()));

  const [touched, setTouched] = useState({ email: false, password: false });
  const [fieldErrors, setFieldErrors] = useState({ email: '', password: '' });
  const [authFeedback, setAuthFeedback] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const activeRoleOption =
    ROLE_OPTIONS.find((option) => option.id === selectedRole) || ROLE_OPTIONS[0];
  const backendConnected = isAuthBackendConnected();

  const handleRoleChange = (roleId) => {
    setSelectedRole(roleId);
    if (authFeedback?.type === 'error') {
      setAuthFeedback(null);
    }
  };

  const handleEmailChange = (event) => {
    const nextValue = event.target.value;
    setEmail(nextValue);
    if (touched.email) {
      setFieldErrors((prev) => ({ ...prev, email: validateEmail(nextValue) }));
    }
    if (authFeedback) {
      setAuthFeedback(null);
    }
  };

  const handlePasswordChange = (event) => {
    const nextValue = event.target.value;
    setPassword(nextValue);
    if (touched.password) {
      setFieldErrors((prev) => ({
        ...prev,
        password: validatePassword(nextValue),
      }));
    }
    if (authFeedback) {
      setAuthFeedback(null);
    }
  };

  const handleEmailBlur = () => {
    setTouched((prev) => ({ ...prev, email: true }));
    setFieldErrors((prev) => ({ ...prev, email: validateEmail(email) }));
  };

  const handlePasswordBlur = () => {
    setTouched((prev) => ({ ...prev, password: true }));
    setFieldErrors((prev) => ({
      ...prev,
      password: validatePassword(password),
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);

    setTouched({ email: true, password: true });
    setFieldErrors({ email: emailError, password: passwordError });
    setAuthFeedback(null);

    if (emailError || passwordError) {
      return;
    }

    setIsSubmitting(true);

    try {
      const session = await loginWithCredentials({
        email,
        password,
        requestedRole: selectedRole,
        rememberMe,
      });

      if (onAuthenticated) {
        onAuthenticated(session);
      }

      // Redirect only after backend verifies credentials and assigned role.
      navigate(session.redirectTo, { replace: true });
    } catch (error) {
      if (error instanceof AuthServiceError && error.code === 'AUTH_NOT_CONNECTED') {
        setAuthFeedback({
          type: 'pending',
          title: 'Pending Backend Integration',
          message: error.message,
        });
      } else {
        setAuthFeedback({
          type: 'error',
          title: 'Sign-in Failed',
          message:
            error?.message ||
            'Unable to verify your credentials. Please check your details and try again.',
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDemoKitchenPreview = () => {
    const demoSession = {
      user: {
        id: 'kitchen-annapurna-001',
        email: 'mess.admin@annapurahostel.org',
        name: 'Annapurna Central Hostel Kitchen',
      },
      verifiedRole: USER_ROLES.KITCHEN_ADMIN,
      isDemoMode: true,
    };

    if (onAuthenticated) {
      onAuthenticated(demoSession);
    }
    navigate(ROUTES.KITCHEN_DASHBOARD);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="w-full max-w-[490px]"
    >
      {/* Form Header */}
      <div className="mb-6">
        <h2 className="font-heading text-2xl font-bold tracking-tight text-[#052E16] sm:text-3xl">
          Welcome Back!
        </h2>
        <p className="mt-1.5 text-sm text-[#6B7280] sm:text-base">
          Sign in to continue making a difference.
        </p>
      </div>

      {/* Main Card Surface */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5 rounded-2xl border border-[#166534]/10 bg-white p-5 shadow-card sm:p-7"
      >
        {/* Role Selection */}
        <RoleSelector
          selectedRole={selectedRole}
          onSelectRole={handleRoleChange}
          disabled={isSubmitting}
        />

        {/* Email Field */}
        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-sm font-medium text-[#1F2937]"
          >
            Email Address
          </label>
          <div className="relative">
            <span
              className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[#6B7280]"
              aria-hidden="true"
            >
              <Mail className="h-[18px] w-[18px]" />
            </span>
            <input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={handleEmailChange}
              onBlur={handleEmailBlur}
              disabled={isSubmitting}
              autoComplete="email"
              inputMode="email"
              placeholder="Enter your email address"
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? 'email-error' : undefined}
              className={`min-h-[46px] w-full rounded-xl border bg-white py-2.5 pl-10 pr-4 text-sm text-[#1F2937] placeholder-[#6B7280]/75 transition-all duration-200 focus:outline-none disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500 ${
                fieldErrors.email
                  ? 'border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-500/15'
                  : 'border-gray-200 hover:border-gray-300 focus:border-[#10B981] focus:ring-4 focus:ring-[#10B981]/15'
              }`}
            />
          </div>
          {fieldErrors.email && (
            <p
              id="email-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {fieldErrors.email}
            </p>
          )}
        </div>

        {/* Password Field */}
        <PasswordInput
          id="password"
          name="password"
          value={password}
          onChange={handlePasswordChange}
          onBlur={handlePasswordBlur}
          error={fieldErrors.password}
          disabled={isSubmitting}
        />

        {/* Remember Me & Forgot Password */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
          <label className="inline-flex min-h-[36px] cursor-pointer items-center gap-2.5 text-sm text-[#1F2937] select-none">
            <input
              type="checkbox"
              name="rememberMe"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              disabled={isSubmitting}
              className="h-4 w-4 rounded border-gray-300 text-[#166534] accent-[#166534] transition focus:ring-2 focus:ring-[#10B981] focus:ring-offset-1"
            />
            <span className="text-sm text-[#6B7280]">Remember me</span>
          </label>

          <Link
            to={ROUTES.FORGOT_PASSWORD}
            className="inline-flex min-h-[36px] items-center text-sm font-medium text-[#166534] transition-colors hover:text-[#052E16] hover:underline focus:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-[#10B981]"
          >
            Forgot password?
          </Link>
        </div>

        {/* Auth Failure / Pending Backend Integration Alert */}
        <AnimatePresence mode="wait">
          {authFeedback && (
            <motion.div
              key={authFeedback.title}
              role="alert"
              aria-live="polite"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className={`flex items-start gap-3 rounded-xl border p-3.5 text-xs leading-relaxed sm:text-sm ${
                authFeedback.type === 'pending'
                  ? 'border-amber-200 bg-amber-50/90 text-amber-900'
                  : 'border-red-200 bg-red-50 text-red-800'
              }`}
            >
              {authFeedback.type === 'pending' ? (
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                  aria-hidden="true"
                />
              ) : (
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-red-600"
                  aria-hidden="true"
                />
              )}
              <div>
                <p className="font-semibold">{authFeedback.title}</p>
                <p className="mt-0.5 opacity-90">{authFeedback.message}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Subtle backend-readiness status hint when idle */}
        {!backendConnected && !authFeedback && (
          <p className="flex items-center gap-2 rounded-lg bg-[#F8FAF5] px-3 py-2 text-xs text-[#6B7280] ring-1 ring-[#166534]/10">
            <Info className="h-3.5 w-3.5 shrink-0 text-[#166534]" aria-hidden="true" />
            <span>
              Auth UI ready — awaiting Node.js / Express &amp; Supabase backend connection.
            </span>
          </p>
        )}

        {/* Submit Button */}
        <motion.button
          type="submit"
          disabled={isSubmitting}
          whileHover={isSubmitting ? undefined : { y: -1 }}
          whileTap={isSubmitting ? undefined : { scale: 0.99 }}
          className="group flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#166534] to-[#14532D] px-5 py-3 font-heading text-sm font-semibold text-white shadow-soft transition-all duration-200 hover:from-[#15803D] hover:to-[#166534] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Verifying credentials...</span>
            </>
          ) : (
            <>
              <span>{activeRoleOption.ctaLabel}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </>
          )}
        </motion.button>

        {/* Explicit Demo Mode entry for Kitchen Portal when backend is disconnected */}
        {!backendConnected && selectedRole === USER_ROLES.KITCHEN_ADMIN && (
          <button
            type="button"
            onClick={handleDemoKitchenPreview}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#10B981]/40 bg-[#ECFDF5] px-4 py-2.5 text-xs font-semibold text-[#166534] transition-colors hover:bg-[#DCFCE7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
          >
            <span>Open Kitchen Portal (Demo Mode)</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </form>

      {/* Footer Links & Enlarged Registration Callout */}
      <div className="mt-6 space-y-4 text-center">
        <div className="rounded-2xl border border-[#166534]/20 bg-gradient-to-br from-[#ECFDF5] via-white to-[#DCFCE7]/50 p-6 text-left shadow-card">
          <div className="flex items-start gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#166534] text-white shadow-soft">
              <UserPlus className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-heading text-lg font-bold text-[#052E16]">
                New to Annsetu?
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#6B7280]">
                Register your institutional kitchen or NGO to start donating or
                collecting surplus meals.
              </p>
            </div>
          </div>

          <Link
            to={ROUTES.REGISTER}
            className="mt-5 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#10B981] px-6 py-3 font-heading text-base font-bold text-[#052E16] shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#166534] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2"
          >
            <span>Create an account</span>
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>

          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-medium text-[#166534]">
            <Link
              to={`${ROUTES.REGISTER}?role=kitchen`}
              className="hover:text-[#052E16] hover:underline"
            >
              Register as Kitchen Admin
            </Link>
            <span className="text-gray-300" aria-hidden="true">•</span>
            <Link
              to={`${ROUTES.REGISTER}?role=ngo`}
              className="hover:text-[#052E16] hover:underline"
            >
              Register as NGO Admin
            </Link>
          </div>
        </div>

        <div className="inline-flex items-center justify-center gap-1.5 text-xs text-[#6B7280]">
          <ShieldCheck className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
          <span>Secure access for kitchens and NGOs.</span>
        </div>
      </div>
    </motion.div>
  );
}
