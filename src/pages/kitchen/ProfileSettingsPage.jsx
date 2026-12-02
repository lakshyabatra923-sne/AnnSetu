import React, { useEffect, useRef, useState } from 'react';
import {
  Building2,
  Pencil,
  Save,
  X,
  Upload,
  ShieldCheck,
  KeyRound,
  AlertCircle,
  CheckCircle2,
  Info,
  Loader2,
} from 'lucide-react';
import { useKitchen } from '../../context/KitchenContext';
import { uploadFoodImage } from '../../services/kitchenService';
import { AuthServiceError, changeAccountPassword } from '../../services/authService';
import {
  INDIAN_STATES,
  KITCHEN_TYPES,
  normalizeIndianMobile,
} from '../../utils/registrationValidation';
import { formatDateOnly } from '../../utils/kitchenFormatters';
import { KitchenLayout } from '../../components/kitchen/KitchenLayout';
import { LoadingSkeleton } from '../../components/kitchen/LoadingSkeleton';
import { VerifiedKitchenBadge } from '../../components/kitchen/StatusBadge';
import { PasswordInput } from '../../components/auth/PasswordInput';

/**
 * Kitchen Organization Profile Settings & Account Security page.
 */
export function ProfileSettingsPage({ onSignOut }) {
  const { kitchenId, profile, isLoading, updateProfile, addToast } = useKitchen();
  const logoInputRef = useRef(null);

  const [isEditing, setIsEditing] = useState(false);
  const [formValues, setFormValues] = useState(null);
  const [profileErrors, setProfileErrors] = useState({});
  const [profileBanner, setProfileBanner] = useState(null);
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [passwordErrors, setPasswordErrors] = useState({});
  const [passwordFeedback, setPasswordFeedback] = useState(null);
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);

  useEffect(() => {
    if (profile && !isEditing) {
      setFormValues({
        organizationName: profile.organizationName || '',
        organizationType: profile.organizationType || '',
        contactPerson: profile.contactPerson || '',
        email: profile.email || '',
        phone: profile.phone || '',
        address: profile.address || '',
        city: profile.city || '',
        state: profile.state || '',
        pinCode: profile.pinCode || '',
        logoUrl: profile.logoUrl || '',
      });
    }
  }, [profile, isEditing]);

  const validateProfile = (vals) => {
    const errs = {};
    if (!vals.organizationName.trim()) {
      errs.organizationName = 'Organization name is required.';
    }
    if (!vals.organizationType) {
      errs.organizationType = 'Organization type is required.';
    }
    if (!vals.contactPerson.trim()) {
      errs.contactPerson = 'Contact person is required.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(vals.email.trim())) {
      errs.email = 'Enter a valid email address.';
    }
    if (!/^[6-9]\d{9}$/.test(normalizeIndianMobile(vals.phone))) {
      errs.phone = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!vals.address.trim()) {
      errs.address = 'Organization address is required.';
    }
    if (!vals.city.trim()) {
      errs.city = 'City is required.';
    }
    if (!vals.state) {
      errs.state = 'State is required.';
    }
    if (!/^[1-9]\d{5}$/.test(vals.pinCode.trim())) {
      errs.pinCode = 'Enter a valid 6-digit Indian PIN code.';
    }
    return errs;
  };

  const handleLogoUpload = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      const { imageUrl } = await uploadFoodImage(file, kitchenId);
      setFormValues((prev) => ({ ...prev, logoUrl: imageUrl }));
      if (!isEditing) {
        await updateProfile({ logoUrl: imageUrl });
      }
    } catch (err) {
      addToast({
        type: 'error',
        title: 'Logo Upload Failed',
        message: err?.message || 'Unable to upload organization image.',
      });
    }
  };

  const handleSaveProfile = async (event) => {
    event.preventDefault();
    if (!formValues || isSavingProfile) return;

    const errs = validateProfile(formValues);
    setProfileErrors(errs);
    setProfileBanner(null);

    if (Object.keys(errs).length > 0) return;

    setIsSavingProfile(true);
    try {
      await updateProfile({
        ...formValues,
        phone: normalizeIndianMobile(formValues.phone),
      });
      setIsEditing(false);
      setProfileBanner({
        type: 'success',
        message: 'Organization profile updated successfully.',
      });
    } catch (err) {
      setProfileBanner({
        type: 'error',
        message: err?.message || 'Failed to save organization changes.',
      });
    } finally {
      setIsSavingProfile(false);
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setProfileErrors({});
    setProfileBanner(null);
    if (profile) {
      setFormValues({
        organizationName: profile.organizationName || '',
        organizationType: profile.organizationType || '',
        contactPerson: profile.contactPerson || '',
        email: profile.email || '',
        phone: profile.phone || '',
        address: profile.address || '',
        city: profile.city || '',
        state: profile.state || '',
        pinCode: profile.pinCode || '',
        logoUrl: profile.logoUrl || '',
      });
    }
  };

  const handlePasswordSubmit = async (event) => {
    event.preventDefault();
    if (isUpdatingPassword) return;

    const errs = {};
    if (!passwordForm.currentPassword) {
      errs.currentPassword = 'Current password is required.';
    }
    if (!passwordForm.newPassword || passwordForm.newPassword.length < 8) {
      errs.newPassword = 'New password must be at least 8 characters.';
    } else if (
      !/[a-z]/.test(passwordForm.newPassword) ||
      !/[A-Z]/.test(passwordForm.newPassword) ||
      !/\d/.test(passwordForm.newPassword)
    ) {
      errs.newPassword =
        'Include uppercase, lowercase, and at least one number.';
    }
    if (passwordForm.confirmPassword !== passwordForm.newPassword) {
      errs.confirmPassword = 'Passwords do not match.';
    }

    setPasswordErrors(errs);
    setPasswordFeedback(null);
    if (Object.keys(errs).length > 0) return;

    setIsUpdatingPassword(true);
    try {
      const result = await changeAccountPassword({
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      });
      setPasswordFeedback({
        type: 'success',
        title: 'Password Updated',
        message: result.message,
      });
      setPasswordForm({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      });
    } catch (err) {
      if (err instanceof AuthServiceError && err.code === 'AUTH_NOT_CONNECTED') {
        setPasswordFeedback({
          type: 'pending',
          title: 'Backend Integration Pending',
          message: err.message,
        });
      } else {
        setPasswordFeedback({
          type: 'error',
          title: 'Password Update Failed',
          message: err?.message || 'Unable to change password.',
        });
      }
    } finally {
      setIsUpdatingPassword(false);
    }
  };

  const inputClass = (err) =>
    `min-h-[42px] w-full rounded-xl border px-3.5 py-2 text-sm transition-all focus:outline-none disabled:cursor-not-allowed disabled:bg-[#F8FAF9] disabled:text-[#4B5563] ${
      err
        ? 'border-red-400 bg-white focus:border-red-500'
        : 'border-gray-200 bg-white focus:border-[#10B981] focus:ring-4 focus:ring-[#10B981]/15'
    }`;

  return (
    <KitchenLayout pageTitle="Profile Settings" onSignOut={onSignOut}>
      {isLoading || !formValues ? (
        <LoadingSkeleton variant="profile" />
      ) : (
        <div className="space-y-6">
          {/* Organization Profile Banner */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#166534]/12 bg-white p-5 shadow-soft sm:flex-row sm:items-center sm:p-6">
            <div className="flex items-center gap-4">
              <div className="relative">
                {formValues.logoUrl ? (
                  <img
                    src={formValues.logoUrl}
                    alt={formValues.organizationName}
                    className="h-16 w-16 rounded-2xl object-cover ring-2 ring-[#10B981]/30"
                  />
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#166534] text-white">
                    <Building2 className="h-7 w-7" aria-hidden="true" />
                  </div>
                )}

                <input
                  ref={logoInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleLogoUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => logoInputRef.current?.click()}
                  title="Upload organization logo"
                  aria-label="Upload organization logo"
                  className="absolute -bottom-1.5 -right-1.5 flex h-7 w-7 items-center justify-center rounded-lg border border-gray-200 bg-white text-[#166534] shadow-sm hover:bg-[#ECFDF5]"
                >
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <div>
                <h2 className="font-heading text-xl font-bold text-[#052E16]">
                  {profile?.organizationName}
                </h2>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <span className="text-xs text-[#6B7280]">
                    {profile?.organizationType}
                  </span>
                  <VerifiedKitchenBadge isVerified={Boolean(profile?.isVerified)} />
                </div>
              </div>
            </div>

            {!isEditing && (
              <button
                type="button"
                onClick={() => {
                  setProfileBanner(null);
                  setIsEditing(true);
                }}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-[#166534] px-4 py-2 font-heading text-xs font-semibold text-white shadow-soft transition-colors hover:bg-[#052E16]"
              >
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Edit Profile</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Organization Details Form */}
            <form
              onSubmit={handleSaveProfile}
              className="rounded-2xl border border-[#166534]/12 bg-white p-5 shadow-soft sm:p-6 lg:col-span-8"
            >
              <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                <div>
                  <h3 className="font-heading text-base font-bold text-[#052E16]">
                    Organization Details
                  </h3>
                  <p className="text-xs text-[#6B7280]">
                    Used for pickup defaults and NGO handover coordination.
                  </p>
                </div>
              </div>

              {profileBanner && (
                <div
                  role="alert"
                  className={`mt-4 flex items-center gap-2.5 rounded-xl border px-4 py-3 text-xs font-medium ${
                    profileBanner.type === 'success'
                      ? 'border-emerald-200 bg-[#ECFDF5] text-[#052E16]'
                      : 'border-red-200 bg-red-50 text-red-800'
                  }`}
                >
                  {profileBanner.type === 'success' ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981]" />
                  ) : (
                    <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
                  )}
                  <span>{profileBanner.message}</span>
                </div>
              )}

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-[#1F2937]">
                    Organization Name
                  </label>
                  <input
                    type="text"
                    disabled={!isEditing || isSavingProfile}
                    value={formValues.organizationName}
                    onChange={(e) =>
                      setFormValues((p) => ({
                        ...p,
                        organizationName: e.target.value,
                      }))
                    }
                    className={inputClass(profileErrors.organizationName)}
                  />
                  {profileErrors.organizationName && (
                    <p className="mt-1 text-xs text-red-600">
                      {profileErrors.organizationName}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#1F2937]">
                    Organization Type
                  </label>
                  <select
                    disabled={!isEditing || isSavingProfile}
                    value={formValues.organizationType}
                    onChange={(e) =>
                      setFormValues((p) => ({
                        ...p,
                        organizationType: e.target.value,
                      }))
                    }
                    className={inputClass(profileErrors.organizationType)}
                  >
                    {KITCHEN_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#1F2937]">
                    Contact Person
                  </label>
                  <input
                    type="text"
                    disabled={!isEditing || isSavingProfile}
                    value={formValues.contactPerson}
                    onChange={(e) =>
                      setFormValues((p) => ({
                        ...p,
                        contactPerson: e.target.value,
                      }))
                    }
                    className={inputClass(profileErrors.contactPerson)}
                  />
                  {profileErrors.contactPerson && (
                    <p className="mt-1 text-xs text-red-600">
                      {profileErrors.contactPerson}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#1F2937]">
                    Email Address
                  </label>
                  <input
                    type="email"
                    disabled={!isEditing || isSavingProfile}
                    value={formValues.email}
                    onChange={(e) =>
                      setFormValues((p) => ({ ...p, email: e.target.value }))
                    }
                    className={inputClass(profileErrors.email)}
                  />
                  {profileErrors.email && (
                    <p className="mt-1 text-xs text-red-600">
                      {profileErrors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#1F2937]">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    disabled={!isEditing || isSavingProfile}
                    value={formValues.phone}
                    onChange={(e) =>
                      setFormValues((p) => ({ ...p, phone: e.target.value }))
                    }
                    className={inputClass(profileErrors.phone)}
                  />
                  {profileErrors.phone && (
                    <p className="mt-1 text-xs text-red-600">
                      {profileErrors.phone}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-[#1F2937]">
                    Organization Address
                  </label>
                  <textarea
                    rows={2}
                    disabled={!isEditing || isSavingProfile}
                    value={formValues.address}
                    onChange={(e) =>
                      setFormValues((p) => ({ ...p, address: e.target.value }))
                    }
                    className={`${inputClass(profileErrors.address)} min-h-[70px]`}
                  />
                  {profileErrors.address && (
                    <p className="mt-1 text-xs text-red-600">
                      {profileErrors.address}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#1F2937]">
                    City
                  </label>
                  <input
                    type="text"
                    disabled={!isEditing || isSavingProfile}
                    value={formValues.city}
                    onChange={(e) =>
                      setFormValues((p) => ({ ...p, city: e.target.value }))
                    }
                    className={inputClass(profileErrors.city)}
                  />
                  {profileErrors.city && (
                    <p className="mt-1 text-xs text-red-600">
                      {profileErrors.city}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#1F2937]">
                    State
                  </label>
                  <select
                    disabled={!isEditing || isSavingProfile}
                    value={formValues.state}
                    onChange={(e) =>
                      setFormValues((p) => ({ ...p, state: e.target.value }))
                    }
                    className={inputClass(profileErrors.state)}
                  >
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#1F2937]">
                    PIN Code
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    disabled={!isEditing || isSavingProfile}
                    value={formValues.pinCode}
                    onChange={(e) =>
                      setFormValues((p) => ({
                        ...p,
                        pinCode: e.target.value.replace(/\D/g, '').slice(0, 6),
                      }))
                    }
                    className={inputClass(profileErrors.pinCode)}
                  />
                  {profileErrors.pinCode && (
                    <p className="mt-1 text-xs text-red-600">
                      {profileErrors.pinCode}
                    </p>
                  )}
                </div>
              </div>

              {isEditing && (
                <div className="mt-6 flex justify-end gap-2.5 border-t border-gray-100 pt-4">
                  <button
                    type="button"
                    disabled={isSavingProfile}
                    onClick={handleCancelEdit}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 px-4 py-2 text-xs font-semibold text-[#4B5563] hover:bg-gray-50"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Cancel Changes</span>
                  </button>
                  <button
                    type="submit"
                    disabled={isSavingProfile}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#166534] px-5 py-2 text-xs font-semibold text-white hover:bg-[#052E16]"
                  >
                    {isSavingProfile ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Save className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>Save Changes</span>
                  </button>
                </div>
              )}
            </form>

            {/* Right Column: Read-only Account Info + Change Password */}
            <div className="space-y-6 lg:col-span-4">
              {/* Read-Only Account Information */}
              <section className="rounded-2xl border border-[#166534]/12 bg-white p-5 shadow-soft">
                <div className="flex items-center gap-2 border-b border-gray-100 pb-3.5">
                  <ShieldCheck
                    className="h-4 w-4 text-[#10B981]"
                    aria-hidden="true"
                  />
                  <h3 className="font-heading text-base font-bold text-[#052E16]">
                    Account Information
                  </h3>
                </div>

                <dl className="mt-4 space-y-3 text-xs">
                  <div className="flex items-center justify-between gap-2 rounded-xl bg-[#F8FAF9] px-3 py-2.5">
                    <dt className="font-medium text-[#6B7280]">User ID</dt>
                    <dd className="font-heading font-bold text-[#052E16]">
                      {profile?.userId}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-2 rounded-xl bg-[#F8FAF9] px-3 py-2.5">
                    <dt className="font-medium text-[#6B7280]">Account Role</dt>
                    <dd className="font-semibold text-[#166534]">
                      Kitchen Admin
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-2 rounded-xl bg-[#F8FAF9] px-3 py-2.5">
                    <dt className="font-medium text-[#6B7280]">
                      Verification Status
                    </dt>
                    <dd>
                      <VerifiedKitchenBadge
                        isVerified={Boolean(profile?.isVerified)}
                      />
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-2 rounded-xl bg-[#F8FAF9] px-3 py-2.5">
                    <dt className="font-medium text-[#6B7280]">
                      Account Created
                    </dt>
                    <dd className="font-semibold text-[#052E16]">
                      {formatDateOnly(profile?.createdAt)}
                    </dd>
                  </div>
                </dl>

                <p className="mt-3 text-[11px] text-[#6B7280]">
                  Identity, role, and verification fields are read-only and
                  managed by backend administrators.
                </p>
              </section>

              {/* Change Password */}
              <form
                onSubmit={handlePasswordSubmit}
                className="rounded-2xl border border-[#166534]/12 bg-white p-5 shadow-soft"
              >
                <div className="flex items-center gap-2 border-b border-gray-100 pb-3.5">
                  <KeyRound
                    className="h-4 w-4 text-[#166534]"
                    aria-hidden="true"
                  />
                  <h3 className="font-heading text-base font-bold text-[#052E16]">
                    Change Password
                  </h3>
                </div>

                <div className="mt-4 space-y-3.5">
                  <PasswordInput
                    id="currentPassword"
                    name="currentPassword"
                    label="Current Password"
                    value={passwordForm.currentPassword}
                    onChange={(e) =>
                      setPasswordForm((p) => ({
                        ...p,
                        currentPassword: e.target.value,
                      }))
                    }
                    error={passwordErrors.currentPassword}
                    disabled={isUpdatingPassword}
                    placeholder="Enter current password"
                    autoComplete="current-password"
                  />

                  <PasswordInput
                    id="newPassword"
                    name="newPassword"
                    label="New Password"
                    value={passwordForm.newPassword}
                    onChange={(e) =>
                      setPasswordForm((p) => ({
                        ...p,
                        newPassword: e.target.value,
                      }))
                    }
                    error={passwordErrors.newPassword}
                    disabled={isUpdatingPassword}
                    placeholder="Create a strong password"
                    autoComplete="new-password"
                  />

                  <PasswordInput
                    id="confirmNewPassword"
                    name="confirmPassword"
                    label="Confirm New Password"
                    value={passwordForm.confirmPassword}
                    onChange={(e) =>
                      setPasswordForm((p) => ({
                        ...p,
                        confirmPassword: e.target.value,
                      }))
                    }
                    error={passwordErrors.confirmPassword}
                    disabled={isUpdatingPassword}
                    placeholder="Re-enter new password"
                    autoComplete="new-password"
                  />

                  {passwordFeedback && (
                    <div
                      role="alert"
                      className={`flex items-start gap-2.5 rounded-xl border p-3 text-xs ${
                        passwordFeedback.type === 'pending'
                          ? 'border-amber-200 bg-amber-50 text-amber-900'
                          : passwordFeedback.type === 'success'
                            ? 'border-emerald-200 bg-[#ECFDF5] text-[#052E16]'
                            : 'border-red-200 bg-red-50 text-red-800'
                      }`}
                    >
                      {passwordFeedback.type === 'pending' ? (
                        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                      ) : passwordFeedback.type === 'success' ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                      ) : (
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                      )}
                      <div>
                        <p className="font-semibold">{passwordFeedback.title}</p>
                        <p className="mt-0.5 opacity-90">
                          {passwordFeedback.message}
                        </p>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isUpdatingPassword}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#166534] px-4 py-2.5 font-heading text-xs font-semibold text-white transition-colors hover:bg-[#052E16] disabled:opacity-60"
                  >
                    {isUpdatingPassword && (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    )}
                    <span>Change Password</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </KitchenLayout>
  );
}
