import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Mail,
  Phone,
  Building2,
  ChefHat,
  MapPin,
  Hash,
  Users,
  FileBadge,
  ShieldCheck,
  Check,
  CheckCircle2,
  AlertCircle,
  Info,
  Loader2,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
} from 'lucide-react';
import { RoleSelector } from './RoleSelector';
import { PasswordInput } from './PasswordInput';
import { ROLE_OPTIONS, USER_ROLES } from '../../constants/roles';
import { ROUTES } from '../../constants/routes';
import {
  AuthServiceError,
  registerAccount,
} from '../../services/authService';
import {
  INDIAN_STATES,
  KITCHEN_TYPES,
  REGISTRATION_STEPS,
  getStepFields,
  normalizeIndianMobile,
  validateRegistrationField,
  validateRegistrationStep,
} from '../../utils/registrationValidation';

const STEP_VARIANTS = {
  enter: (direction) => ({
    opacity: 0,
    x: direction >= 0 ? 18 : -18,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction) => ({
    opacity: 0,
    x: direction >= 0 ? -18 : 18,
  }),
};

/**
 * Shared rounded input / select / textarea field with icon, optional indicator, and inline errors.
 */
function FormField({
  id,
  name,
  label,
  icon: Icon,
  error,
  optional = false,
  as = 'input',
  children,
  prefix,
  className = '',
  ...props
}) {
  const errorId = `${id}-error`;
  const borderClass = error
    ? 'border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-500/15'
    : 'border-gray-200 hover:border-gray-300 focus:border-[#10B981] focus:ring-4 focus:ring-[#10B981]/15';

  const baseControlClass = `w-full rounded-xl border bg-white text-sm text-[#1F2937] placeholder-[#6B7280]/75 transition-all duration-200 focus:outline-none disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500 ${borderClass}`;

  return (
    <div className={className}>
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <label htmlFor={id} className="block text-sm font-medium text-[#1F2937]">
          {label}
        </label>
        {optional && (
          <span className="text-xs font-medium text-[#6B7280]">Optional</span>
        )}
      </div>

      <div className="relative">
        {Icon && (
          <span
            className={`pointer-events-none absolute left-0 flex items-center pl-3.5 text-[#6B7280] ${
              as === 'textarea' ? 'top-3' : 'inset-y-0'
            }`}
            aria-hidden="true"
          >
            <Icon className="h-[18px] w-[18px]" />
          </span>
        )}

        {prefix && (
          <span className="pointer-events-none absolute inset-y-0 left-9 flex items-center border-r border-gray-200 pr-2.5 text-xs font-semibold text-[#166534]">
            {prefix}
          </span>
        )}

        {as === 'select' ? (
          <>
            <select
              id={id}
              name={name}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? errorId : undefined}
              style={{
                appearance: 'none',
                WebkitAppearance: 'none',
                MozAppearance: 'none',
                backgroundImage: 'none',
              }}
              className={`${baseControlClass} min-h-[46px] appearance-none bg-none py-2.5 pr-10 ${
                Icon ? 'pl-10' : 'pl-3.5'
              }`}
              {...props}
            >
              {children}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
              aria-hidden="true"
            />
          </>
        ) : as === 'textarea' ? (
          <textarea
            id={id}
            name={name}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            className={`${baseControlClass} min-h-[78px] resize-none py-2.5 pr-4 ${
              Icon ? 'pl-10' : 'pl-3.5'
            }`}
            {...props}
          />
        ) : (
          <input
            id={id}
            name={name}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            className={`${baseControlClass} min-h-[46px] py-2.5 pr-4 ${
              prefix ? 'pl-[4.75rem]' : Icon ? 'pl-10' : 'pl-3.5'
            }`}
            {...props}
          />
        )}
      </div>

      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * Three-step progress indicator showing Personal, Organisation, and Security steps.
 */
function StepProgress({ currentStep, onStepSelect }) {
  return (
    <nav aria-label="Registration progress" className="mb-6">
      <ol className="grid grid-cols-3 items-start gap-2">
        {REGISTRATION_STEPS.map((step, index) => {
          const isCompleted = currentStep > step.id;
          const isActive = currentStep === step.id;
          const canJumpBack = isCompleted;

          return (
            <li key={step.id} className="relative flex flex-col items-center text-center">
              {index < REGISTRATION_STEPS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="absolute left-[calc(50%+18px)] right-[calc(-50%+18px)] top-4 h-0.5 rounded-full bg-gray-200"
                >
                  <motion.div
                    initial={false}
                    animate={{ width: isCompleted ? '100%' : '0%' }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="h-full rounded-full bg-[#10B981]"
                  />
                </div>
              )}

              <button
                type="button"
                disabled={!canJumpBack}
                onClick={() => canJumpBack && onStepSelect(step.id)}
                aria-current={isActive ? 'step' : undefined}
                className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2 ${
                  isCompleted
                    ? 'cursor-pointer bg-[#10B981] text-white shadow-soft hover:bg-[#166534]'
                    : isActive
                      ? 'bg-[#166534] text-white ring-4 ring-[#10B981]/20'
                      : 'cursor-default border border-gray-200 bg-white text-[#6B7280]'
                }`}
              >
                {isCompleted ? (
                  <Check className="h-4 w-4 stroke-[2.75]" aria-hidden="true" />
                ) : (
                  <span>{step.id}</span>
                )}
              </button>

              <span
                className={`mt-2 text-[11px] font-semibold leading-tight sm:text-xs ${
                  isActive
                    ? 'text-[#052E16]'
                    : isCompleted
                      ? 'text-[#166534]'
                      : 'text-[#6B7280]'
                }`}
              >
                <span className="hidden sm:inline">{step.title}</span>
                <span className="sm:hidden">{step.shortTitle}</span>
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/**
 * Multi-step registration form for Kitchen Admin and NGO Admin accounts.
 */
export function RegisterForm({ selectedRole, onRoleChange }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [stepDirection, setStepDirection] = useState(1);

  const [formValues, setFormValues] = useState({
    role: selectedRole,
    fullName: '',
    email: '',
    mobileNumber: '',
    kitchenName: '',
    kitchenType: '',
    ngoName: '',
    ngoRegistrationNumber: '',
    dailyMealCapacity: '',
    address: '',
    city: '',
    state: '',
    pinCode: '',
    password: '',
    confirmPassword: '',
  });

  const [touched, setTouched] = useState({});
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitFeedback, setSubmitFeedback] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isKitchenAdmin = formValues.role === USER_ROLES.KITCHEN_ADMIN;

  const activeRoleOption =
    ROLE_OPTIONS.find((option) => option.id === formValues.role) || ROLE_OPTIONS[0];

  const handleRoleSelect = (roleId) => {
    setFormValues((prev) => ({ ...prev, role: roleId }));
    if (onRoleChange) {
      onRoleChange(roleId);
    }
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next.kitchenName;
      delete next.kitchenType;
      delete next.ngoName;
      delete next.ngoRegistrationNumber;
      delete next.dailyMealCapacity;
      return next;
    });
    if (submitFeedback) {
      setSubmitFeedback(null);
    }
  };

  const updateField = (field, rawValue) => {
    const nextValues = { ...formValues, [field]: rawValue };
    setFormValues(nextValues);

    if (touched[field]) {
      setFieldErrors((prev) => ({
        ...prev,
        [field]: validateRegistrationField(field, rawValue, nextValues),
      }));
    }

    if (field === 'password' && touched.confirmPassword) {
      setFieldErrors((prev) => ({
        ...prev,
        confirmPassword: validateRegistrationField(
          'confirmPassword',
          nextValues.confirmPassword,
          nextValues
        ),
      }));
    }

    if (submitFeedback) {
      setSubmitFeedback(null);
    }
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setFieldErrors((prev) => ({
      ...prev,
      [field]: validateRegistrationField(field, formValues[field], formValues),
    }));
  };

  const markStepTouched = (stepErrors, step) => {
    const stepFields = getStepFields(step, formValues.role);

    setTouched((prev) => {
      const next = { ...prev };
      for (const field of stepFields) {
        next[field] = true;
      }
      return next;
    });

    setFieldErrors((prev) => {
      const next = { ...prev };
      for (const field of stepFields) {
        next[field] = stepErrors[field] || '';
      }
      return next;
    });
  };

  const handleContinue = (event) => {
    event?.preventDefault();
    const { errors, isValid } = validateRegistrationStep(currentStep, formValues);
    markStepTouched(errors, currentStep);

    if (!isValid) {
      return;
    }

    setStepDirection(1);
    setCurrentStep((prev) => Math.min(prev + 1, 3));
  };

  const handlePrevious = () => {
    setSubmitFeedback(null);
    setStepDirection(-1);
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleStepJump = (targetStep) => {
    if (targetStep < currentStep) {
      setSubmitFeedback(null);
      setStepDirection(-1);
      setCurrentStep(targetStep);
    }
  };

  const buildRegistrationPayload = () => {
    const sharedAddress = {
      address: formValues.address.trim(),
      city: formValues.city.trim(),
      state: formValues.state,
      pinCode: formValues.pinCode.trim(),
    };

    const organisationDetails = isKitchenAdmin
      ? {
          kitchenName: formValues.kitchenName.trim(),
          kitchenType: formValues.kitchenType,
          ...sharedAddress,
        }
      : {
          ngoName: formValues.ngoName.trim(),
          ngoRegistrationNumber: formValues.ngoRegistrationNumber.trim() || null,
          dailyMealCapacity: Number(formValues.dailyMealCapacity),
          ...sharedAddress,
        };

    return {
      role: formValues.role,
      fullName: formValues.fullName.trim(),
      email: formValues.email.trim(),
      mobileNumber: normalizeIndianMobile(formValues.mobileNumber),
      organisationDetails,
      password: formValues.password,
    };
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (currentStep < 3) {
      handleContinue();
      return;
    }

    const { errors, isValid } = validateRegistrationStep(3, formValues);
    markStepTouched(errors, 3);
    setSubmitFeedback(null);

    if (!isValid) {
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await registerAccount(buildRegistrationPayload());
      setSubmitFeedback({
        type: 'success',
        title: 'Registration Submitted',
        message: result.message,
      });
    } catch (error) {
      if (error instanceof AuthServiceError && error.code === 'AUTH_NOT_CONNECTED') {
        setSubmitFeedback({
          type: 'pending',
          title: 'Backend Integration Pending',
          message: error.message,
        });
      } else {
        setSubmitFeedback({
          type: 'error',
          title: 'Registration Failed',
          message:
            error?.message ||
            'Unable to process your registration right now. Please try again.',
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="w-full max-w-[520px]"
    >
      {/* Form Header */}
      <div className="mb-5">
        <h2 className="font-heading text-2xl font-bold tracking-tight text-[#052E16] sm:text-3xl">
          Create Your Account
        </h2>
        <p className="mt-1.5 text-sm text-[#6B7280] sm:text-base">
          Onboard your kitchen or NGO to start redistributing surplus food.
        </p>
      </div>

      {/* Main Card Surface */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-2xl border border-[#166534]/10 bg-white p-5 shadow-card sm:p-7"
      >
        <StepProgress currentStep={currentStep} onStepSelect={handleStepJump} />

        <AnimatePresence mode="wait" custom={stepDirection}>
          {currentStep === 1 && (
            <motion.div
              key="step-1"
              custom={stepDirection}
              variants={STEP_VARIANTS}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="space-y-4"
            >
              <RoleSelector
                label="Select your role"
                selectedRole={formValues.role}
                onSelectRole={handleRoleSelect}
                disabled={isSubmitting}
              />

              <FormField
                id="fullName"
                name="fullName"
                label="Full Name"
                icon={User}
                type="text"
                autoComplete="name"
                placeholder="Enter your full name"
                value={formValues.fullName}
                onChange={(e) => updateField('fullName', e.target.value)}
                onBlur={() => handleBlur('fullName')}
                error={fieldErrors.fullName}
                disabled={isSubmitting}
              />

              <FormField
                id="reg-email"
                name="email"
                label="Email Address"
                icon={Mail}
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="name@organisation.org"
                value={formValues.email}
                onChange={(e) => updateField('email', e.target.value)}
                onBlur={() => handleBlur('email')}
                error={fieldErrors.email}
                disabled={isSubmitting}
              />

              <FormField
                id="mobileNumber"
                name="mobileNumber"
                label="Mobile Number"
                icon={Phone}
                prefix="+91"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                maxLength={14}
                placeholder="10-digit mobile number"
                value={formValues.mobileNumber}
                onChange={(e) => updateField('mobileNumber', e.target.value)}
                onBlur={() => handleBlur('mobileNumber')}
                error={fieldErrors.mobileNumber}
                disabled={isSubmitting}
              />
            </motion.div>
          )}

          {currentStep === 2 && (
            <motion.div
              key={`step-2-${formValues.role}`}
              custom={stepDirection}
              variants={STEP_VARIANTS}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="space-y-4"
            >
              {/* Dynamic role context banner */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-[#10B981]/25 bg-[#ECFDF5] px-3.5 py-2.5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#166534]">
                    {activeRoleOption.label} Organisation
                  </p>
                  <p className="text-xs text-[#052E16]/80">
                    {activeRoleOption.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handlePrevious}
                  className="shrink-0 text-xs font-semibold text-[#166534] hover:text-[#052E16] hover:underline focus:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-[#10B981]"
                >
                  Change role
                </button>
              </div>

              {isKitchenAdmin ? (
                <>
                  <FormField
                    id="kitchenName"
                    name="kitchenName"
                    label="Kitchen or Institution Name"
                    icon={Building2}
                    type="text"
                    autoComplete="organization"
                    placeholder="e.g. Vivekananda Hostel Mess"
                    value={formValues.kitchenName}
                    onChange={(e) => updateField('kitchenName', e.target.value)}
                    onBlur={() => handleBlur('kitchenName')}
                    error={fieldErrors.kitchenName}
                    disabled={isSubmitting}
                  />

                  <FormField
                    id="kitchenType"
                    name="kitchenType"
                    label="Kitchen Type"
                    icon={ChefHat}
                    as="select"
                    value={formValues.kitchenType}
                    onChange={(e) => updateField('kitchenType', e.target.value)}
                    onBlur={() => handleBlur('kitchenType')}
                    error={fieldErrors.kitchenType}
                    disabled={isSubmitting}
                  >
                    <option value="">Select kitchen type</option>
                    {KITCHEN_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </FormField>
                </>
              ) : (
                <>
                  <FormField
                    id="ngoName"
                    name="ngoName"
                    label="NGO Name"
                    icon={Building2}
                    type="text"
                    autoComplete="organization"
                    placeholder="e.g. Seva Anna Foundation"
                    value={formValues.ngoName}
                    onChange={(e) => updateField('ngoName', e.target.value)}
                    onBlur={() => handleBlur('ngoName')}
                    error={fieldErrors.ngoName}
                    disabled={isSubmitting}
                  />

                  <FormField
                    id="ngoRegistrationNumber"
                    name="ngoRegistrationNumber"
                    label="NGO Registration Number"
                    optional
                    icon={FileBadge}
                    type="text"
                    placeholder="Darpan ID / Trust / Society Reg. No. (if applicable)"
                    value={formValues.ngoRegistrationNumber}
                    onChange={(e) =>
                      updateField('ngoRegistrationNumber', e.target.value)
                    }
                    onBlur={() => handleBlur('ngoRegistrationNumber')}
                    error={fieldErrors.ngoRegistrationNumber}
                    disabled={isSubmitting}
                  />
                </>
              )}

              <FormField
                id="address"
                name="address"
                label="Complete Address"
                icon={MapPin}
                as="textarea"
                autoComplete="street-address"
                placeholder="Building, street, campus or landmark"
                value={formValues.address}
                onChange={(e) => updateField('address', e.target.value)}
                onBlur={() => handleBlur('address')}
                error={fieldErrors.address}
                disabled={isSubmitting}
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField
                  id="city"
                  name="city"
                  label="City"
                  type="text"
                  autoComplete="address-level2"
                  placeholder="e.g. Bengaluru"
                  value={formValues.city}
                  onChange={(e) => updateField('city', e.target.value)}
                  onBlur={() => handleBlur('city')}
                  error={fieldErrors.city}
                  disabled={isSubmitting}
                />

                <FormField
                  id="state"
                  name="state"
                  label="State"
                  as="select"
                  autoComplete="address-level1"
                  value={formValues.state}
                  onChange={(e) => updateField('state', e.target.value)}
                  onBlur={() => handleBlur('state')}
                  error={fieldErrors.state}
                  disabled={isSubmitting}
                >
                  <option value="">Select state</option>
                  {INDIAN_STATES.map((stateName) => (
                    <option key={stateName} value={stateName}>
                      {stateName}
                    </option>
                  ))}
                </FormField>
              </div>

              <div
                className={`grid grid-cols-1 gap-4 ${
                  isKitchenAdmin ? '' : 'sm:grid-cols-2'
                }`}
              >
                <FormField
                  id="pinCode"
                  name="pinCode"
                  label="PIN Code"
                  icon={Hash}
                  type="text"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  maxLength={6}
                  placeholder="6-digit PIN code"
                  value={formValues.pinCode}
                  onChange={(e) =>
                    updateField('pinCode', e.target.value.replace(/\D/g, '').slice(0, 6))
                  }
                  onBlur={() => handleBlur('pinCode')}
                  error={fieldErrors.pinCode}
                  disabled={isSubmitting}
                />

                {!isKitchenAdmin && (
                  <FormField
                    id="dailyMealCapacity"
                    name="dailyMealCapacity"
                    label="Daily Meal Capacity"
                    icon={Users}
                    type="number"
                    min="1"
                    max="100000"
                    inputMode="numeric"
                    placeholder="Meals / day (e.g. 250)"
                    value={formValues.dailyMealCapacity}
                    onChange={(e) => updateField('dailyMealCapacity', e.target.value)}
                    onBlur={() => handleBlur('dailyMealCapacity')}
                    error={fieldErrors.dailyMealCapacity}
                    disabled={isSubmitting}
                  />
                )}
              </div>
            </motion.div>
          )}

          {currentStep === 3 && (
            <motion.div
              key="step-3"
              custom={stepDirection}
              variants={STEP_VARIANTS}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="space-y-4"
            >
              <PasswordInput
                id="register-password"
                name="password"
                label="Password"
                value={formValues.password}
                onChange={(e) => updateField('password', e.target.value)}
                onBlur={() => handleBlur('password')}
                error={fieldErrors.password}
                disabled={isSubmitting}
                placeholder="Create a strong password"
                autoComplete="new-password"
              />

              <PasswordInput
                id="confirm-password"
                name="confirmPassword"
                label="Confirm Password"
                value={formValues.confirmPassword}
                onChange={(e) => updateField('confirmPassword', e.target.value)}
                onBlur={() => handleBlur('confirmPassword')}
                error={fieldErrors.confirmPassword}
                disabled={isSubmitting}
                placeholder="Re-enter your password"
                autoComplete="new-password"
              />

              {/* Registration Feedback Alert */}
              <AnimatePresence mode="wait">
                {submitFeedback && (
                  <motion.div
                    key={submitFeedback.title}
                    role="alert"
                    aria-live="polite"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className={`flex items-start gap-3 rounded-xl border p-3.5 text-xs leading-relaxed sm:text-sm ${
                      submitFeedback.type === 'pending'
                        ? 'border-amber-200 bg-amber-50/90 text-amber-900'
                        : submitFeedback.type === 'success'
                          ? 'border-emerald-200 bg-[#ECFDF5] text-[#052E16]'
                          : 'border-red-200 bg-red-50 text-red-800'
                    }`}
                  >
                    {submitFeedback.type === 'pending' ? (
                      <Info
                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                        aria-hidden="true"
                      />
                    ) : submitFeedback.type === 'success' ? (
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]"
                        aria-hidden="true"
                      />
                    ) : (
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-red-600"
                        aria-hidden="true"
                      />
                    )}
                    <div>
                      <p className="font-semibold">{submitFeedback.title}</p>
                      <p className="mt-0.5 opacity-90">{submitFeedback.message}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div
          className={`mt-6 flex items-center gap-3 ${
            currentStep > 1 ? 'justify-between' : 'justify-end'
          }`}
        >
          {currentStep > 1 && (
            <button
              type="button"
              onClick={handlePrevious}
              disabled={isSubmitting}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 font-heading text-sm font-semibold text-[#1F2937] transition-colors hover:border-[#166534]/30 hover:bg-[#F8FAF5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous</span>
            </button>
          )}

          {currentStep < 3 ? (
            <motion.button
              key="btn-continue"
              type="button"
              onClick={handleContinue}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.99 }}
              className={`group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#166534] to-[#14532D] px-6 py-2.5 font-heading text-sm font-semibold text-white shadow-soft transition-all duration-200 hover:from-[#15803D] hover:to-[#166534] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2 ${
                currentStep === 1 ? 'w-full' : ''
              }`}
            >
              <span>Continue</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </motion.button>
          ) : (
            <motion.button
              key="btn-create-account"
              type="submit"
              disabled={isSubmitting}
              whileHover={isSubmitting ? undefined : { y: -1 }}
              whileTap={isSubmitting ? undefined : { scale: 0.99 }}
              className="group inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#166534] to-[#14532D] px-6 py-2.5 font-heading text-sm font-semibold text-white shadow-soft transition-all duration-200 hover:from-[#15803D] hover:to-[#166534] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Creating account...</span>
                </>
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </>
              )}
            </motion.button>
          )}
        </div>
      </form>

      {/* Footer Links & Security Note */}
      <div className="mt-6 space-y-3 text-center">
        <p className="text-sm text-[#6B7280]">
          Already have an account?{' '}
          <Link
            to={ROUTES.LOGIN}
            className="font-semibold text-[#166534] transition-colors hover:text-[#052E16] hover:underline focus:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-[#10B981]"
          >
            Sign In
          </Link>
        </p>

        <div className="inline-flex items-center justify-center gap-1.5 text-xs text-[#6B7280]">
          <ShieldCheck className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
          <span>Verified onboarding for kitchens and NGOs.</span>
        </div>
      </div>
    </motion.div>
  );
}
