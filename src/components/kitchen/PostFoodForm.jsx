import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Utensils,
  Clock,
  MapPin,
  RotateCcw,
  Eye,
  Send,
  Loader2,
  Package,
  Sparkles,
  X,
} from 'lucide-react';
import {
  FOOD_CATEGORIES,
  FOOD_SAFETY_DECLARATIONS,
  QUANTITY_LABELS,
} from '../../data/kitchenMockData';
import { ROUTES } from '../../constants/routes';
import { useKitchen } from '../../context/KitchenContext';
import { normalizeIndianMobile } from '../../utils/registrationValidation';
import {
  formatDateTime,
  toDateTimeLocalValue,
} from '../../utils/kitchenFormatters';
import { ImageUpload } from './ImageUpload';
import { FoodSafetyChecklist } from './FoodSafetyChecklist';

function buildInitialState(profile) {
  const now = new Date();
  const defaultPrepared = new Date(now.getTime() - 30 * 60 * 1000);
  const defaultDeadline = new Date(now.getTime() + 3 * 60 * 60 * 1000);

  const orgAddress = profile
    ? `${profile.address}, ${profile.city}, ${profile.state} ${profile.pinCode}`
    : '';

  return {
    foodTitle: '',
    category: 'Vegetarian',
    description: '',
    quantity: '',
    quantityLabel: 'Meals',
    preparedAt: toDateTimeLocalValue(defaultPrepared),
    pickupDeadline: toDateTimeLocalValue(defaultDeadline),
    storageInfo: '',
    useOrgAddress: Boolean(orgAddress),
    pickupAddress: orgAddress,
    contactPerson: profile?.contactPerson || '',
    contactPhone: profile?.phone || '',
    pickupInstructions: '',
    imageUrl: '',
    allergenInfo: '',
    safetyDeclarations: FOOD_SAFETY_DECLARATIONS.reduce((acc, item) => {
      acc[item.id] = false;
      return acc;
    }, {}),
  };
}

function validatePostFood(values) {
  const errors = {};
  const nowMs = Date.now();

  if (!values.foodTitle.trim()) {
    errors.foodTitle = 'Food title is required.';
  }
  if (!values.category) {
    errors.category = 'Please select a food category.';
  }
  if (!values.description.trim()) {
    errors.description = 'Please provide a brief food description.';
  }

  const qty = Number(values.quantity);
  if (!values.quantity || Number.isNaN(qty) || qty <= 0) {
    errors.quantity = 'Meal quantity must be greater than zero.';
  }

  const preparedMs = new Date(values.preparedAt).getTime();
  const deadlineMs = new Date(values.pickupDeadline).getTime();

  if (!values.preparedAt || Number.isNaN(preparedMs)) {
    errors.preparedAt = 'Preparation date and time is required.';
  } else if (preparedMs > nowMs) {
    errors.preparedAt = 'Prepared time cannot be in the future.';
  }

  if (!values.pickupDeadline || Number.isNaN(deadlineMs)) {
    errors.pickupDeadline = 'Pickup deadline is required.';
  } else if (deadlineMs <= nowMs) {
    errors.pickupDeadline = 'Pickup deadline must be in the future.';
  } else if (!Number.isNaN(preparedMs) && deadlineMs <= preparedMs) {
    errors.pickupDeadline = 'Pickup deadline must be after preparation time.';
  }

  if (!values.storageInfo.trim()) {
    errors.storageInfo = 'Storage information is required.';
  }
  if (!values.pickupAddress.trim()) {
    errors.pickupAddress = 'Pickup address is required.';
  }
  if (!values.contactPerson.trim()) {
    errors.contactPerson = 'Contact person name is required.';
  }

  const normalizedPhone = normalizeIndianMobile(values.contactPhone);
  if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
    errors.contactPhone = 'Enter a valid 10-digit Indian mobile number.';
  }

  const allChecked = FOOD_SAFETY_DECLARATIONS.every(
    (item) => values.safetyDeclarations[item.id]
  );
  if (!allChecked) {
    errors.safetyDeclarations =
      'Please confirm all five mandatory food safety declarations before publishing.';
  }

  return errors;
}

/**
 * Multi-section Post Food form with validation, image upload, safety declarations,
 * and live NGO Marketplace preview.
 */
export function PostFoodForm() {
  const navigate = useNavigate();
  const { kitchenId, profile, createDonation, addToast } = useKitchen();

  const savedOrgAddress = useMemo(() => {
    if (!profile) return '';
    return `${profile.address}, ${profile.city}, ${profile.state} ${profile.pinCode}`;
  }, [profile]);

  const [formValues, setFormValues] = useState(() => buildInitialState(profile));
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [previewModalOpen, setPreviewModalOpen] = useState(false);

  const updateField = (field, value) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleToggleOrgAddress = (checked) => {
    setFormValues((prev) => ({
      ...prev,
      useOrgAddress: checked,
      pickupAddress: checked ? savedOrgAddress : '',
    }));
    if (errors.pickupAddress) {
      setErrors((prev) => ({ ...prev, pickupAddress: '' }));
    }
  };

  const handleToggleDeclaration = (id) => {
    setFormValues((prev) => ({
      ...prev,
      safetyDeclarations: {
        ...prev.safetyDeclarations,
        [id]: !prev.safetyDeclarations[id],
      },
    }));
    if (errors.safetyDeclarations) {
      setErrors((prev) => ({ ...prev, safetyDeclarations: '' }));
    }
  };

  const handleReset = () => {
    setFormValues(buildInitialState(profile));
    setErrors({});
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validatePostFood(formValues);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      addToast({
        type: 'error',
        title: 'Please check form fields',
        message: 'Fix the highlighted validation errors before publishing.',
      });
      return;
    }

    setIsSubmitting(true);
    try {
      await createDonation({
        ...formValues,
        preparedAt: new Date(formValues.preparedAt).toISOString(),
        pickupDeadline: new Date(formValues.pickupDeadline).toISOString(),
        contactPhone: normalizeIndianMobile(formValues.contactPhone),
      });
      navigate(ROUTES.KITCHEN_DONATIONS);
    } catch (err) {
      addToast({
        type: 'error',
        title: 'Publish Failed',
        message: err?.message || 'Unable to publish donation right now.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = (fieldError) =>
    `min-h-[44px] w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#1F2937] placeholder-[#6B7280]/75 transition-all focus:outline-none disabled:bg-gray-50 ${
      fieldError
        ? 'border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-500/15'
        : 'border-gray-200 hover:border-gray-300 focus:border-[#10B981] focus:ring-4 focus:ring-[#10B981]/15'
    }`;

  const previewCard = (
    <div className="overflow-hidden rounded-2xl border border-[#166534]/15 bg-white shadow-soft">
      <div className="relative h-44 bg-[#052E16]">
        <img
          src={formValues.imageUrl || '/images/hero-indian-meals.jpg'}
          alt={formValues.foodTitle || 'NGO Marketplace preview'}
          className="h-full w-full object-cover"
        />
        <span className="absolute left-3 top-3 rounded-full bg-green-50 px-2.5 py-1 text-[11px] font-semibold text-green-700 ring-1 ring-green-600/20">
          Available
        </span>
        <span className="absolute bottom-3 left-3 rounded-lg bg-[#052E16]/80 px-2.5 py-1 text-[11px] font-semibold text-emerald-100 backdrop-blur-sm">
          {formValues.category}
        </span>
      </div>

      <div className="space-y-3 p-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#166534]">
            {profile?.organizationName || 'Your Kitchen'}
          </p>
          <h3 className="mt-0.5 font-heading text-base font-bold text-[#052E16]">
            {formValues.foodTitle.trim() || 'Surplus Meal Title'}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#ECFDF5] px-2.5 py-1 font-semibold text-[#166534]">
            <Package className="h-3.5 w-3.5" aria-hidden="true" />
            {formValues.quantity || '0'} {formValues.quantityLabel}
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium text-orange-700">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            Deadline:{' '}
            {formValues.pickupDeadline
              ? formatDateTime(formValues.pickupDeadline)
              : 'Not set'}
          </span>
        </div>

        <p className="flex items-start gap-1.5 text-xs text-[#6B7280]">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#166534]" aria-hidden="true" />
          <span className="line-clamp-2">
            {formValues.pickupAddress.trim() || 'Pickup location will appear here'}
          </span>
        </p>
      </div>
    </div>
  );

  return (
    <>
      <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Left Main Form Sections (A - D) */}
        <div className="space-y-6 xl:col-span-8">
          {/* Section A: Food Information */}
          <section className="rounded-2xl border border-[#166534]/12 bg-white p-5 shadow-soft sm:p-6">
            <div className="flex items-center gap-2.5 border-b border-gray-100 pb-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#ECFDF5] font-heading text-xs font-bold text-[#166534]">
                A
              </span>
              <div>
                <h2 className="font-heading text-base font-bold text-[#052E16]">
                  Food Information
                </h2>
                <p className="text-xs text-[#6B7280]">
                  Describe the surplus dishes and available portion count.
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="foodTitle"
                  className="mb-1.5 block text-sm font-medium text-[#1F2937]"
                >
                  Food Title
                </label>
                <input
                  id="foodTitle"
                  type="text"
                  value={formValues.foodTitle}
                  onChange={(e) => updateField('foodTitle', e.target.value)}
                  placeholder="e.g. Steamed Rice, Dal Tadka & Mixed Veg"
                  className={inputClass(errors.foodTitle)}
                />
                {errors.foodTitle && (
                  <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                    {errors.foodTitle}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="category"
                  className="mb-1.5 block text-sm font-medium text-[#1F2937]"
                >
                  Food Category
                </label>
                <select
                  id="category"
                  value={formValues.category}
                  onChange={(e) => updateField('category', e.target.value)}
                  className={inputClass(errors.category)}
                >
                  {FOOD_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                {errors.category && (
                  <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                    {errors.category}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="quantity"
                    className="mb-1.5 block text-sm font-medium text-[#1F2937]"
                  >
                    Meal Quantity
                  </label>
                  <input
                    id="quantity"
                    type="number"
                    min="1"
                    value={formValues.quantity}
                    onChange={(e) => updateField('quantity', e.target.value)}
                    placeholder="e.g. 50"
                    className={inputClass(errors.quantity)}
                  />
                  {errors.quantity && (
                    <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                      {errors.quantity}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="quantityLabel"
                    className="mb-1.5 block text-sm font-medium text-[#1F2937]"
                  >
                    Quantity Label
                  </label>
                  <select
                    id="quantityLabel"
                    value={formValues.quantityLabel}
                    onChange={(e) => updateField('quantityLabel', e.target.value)}
                    className={inputClass()}
                  >
                    {QUANTITY_LABELS.map((label) => (
                      <option key={label} value={label}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="description"
                  className="mb-1.5 block text-sm font-medium text-[#1F2937]"
                >
                  Food Description
                </label>
                <textarea
                  id="description"
                  rows={3}
                  value={formValues.description}
                  onChange={(e) => updateField('description', e.target.value)}
                  placeholder="Mention dishes included, packaging type, and serving readiness..."
                  className={`${inputClass(errors.description)} min-h-[90px] resize-y`}
                />
                {errors.description && (
                  <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                    {errors.description}
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Section B: Preparation and Pickup */}
          <section className="rounded-2xl border border-[#166534]/12 bg-white p-5 shadow-soft sm:p-6">
            <div className="flex items-center gap-2.5 border-b border-gray-100 pb-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#ECFDF5] font-heading text-xs font-bold text-[#166534]">
                B
              </span>
              <div>
                <h2 className="font-heading text-base font-bold text-[#052E16]">
                  Preparation &amp; Pickup
                </h2>
                <p className="text-xs text-[#6B7280]">
                  Set safe-use timings, storage conditions, and collection point.
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="preparedAt"
                  className="mb-1.5 block text-sm font-medium text-[#1F2937]"
                >
                  Prepared Date &amp; Time
                </label>
                <input
                  id="preparedAt"
                  type="datetime-local"
                  value={formValues.preparedAt}
                  onChange={(e) => updateField('preparedAt', e.target.value)}
                  className={inputClass(errors.preparedAt)}
                />
                {errors.preparedAt && (
                  <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                    {errors.preparedAt}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="pickupDeadline"
                  className="mb-1.5 block text-sm font-medium text-[#1F2937]"
                >
                  Pickup Deadline
                </label>
                <input
                  id="pickupDeadline"
                  type="datetime-local"
                  value={formValues.pickupDeadline}
                  onChange={(e) => updateField('pickupDeadline', e.target.value)}
                  className={inputClass(errors.pickupDeadline)}
                />
                {errors.pickupDeadline && (
                  <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                    {errors.pickupDeadline}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="storageInfo"
                  className="mb-1.5 block text-sm font-medium text-[#1F2937]"
                >
                  Storage Information
                </label>
                <input
                  id="storageInfo"
                  type="text"
                  value={formValues.storageInfo}
                  onChange={(e) => updateField('storageInfo', e.target.value)}
                  placeholder="e.g. Insulated steel hot cases (>60°C) or refrigerated at 4°C"
                  className={inputClass(errors.storageInfo)}
                />
                {errors.storageInfo && (
                  <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                    {errors.storageInfo}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="pickupAddress"
                    className="block text-sm font-medium text-[#1F2937]"
                  >
                    Pickup Address
                  </label>
                  {savedOrgAddress && (
                    <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#166534]">
                      <input
                        type="checkbox"
                        checked={formValues.useOrgAddress}
                        onChange={(e) => handleToggleOrgAddress(e.target.checked)}
                        className="h-4 w-4 rounded border-gray-300 text-[#166534] accent-[#166534]"
                      />
                      <span>Use saved organization address</span>
                    </label>
                  )}
                </div>

                <textarea
                  id="pickupAddress"
                  rows={2}
                  value={formValues.pickupAddress}
                  onChange={(e) => {
                    updateField('pickupAddress', e.target.value);
                    if (formValues.useOrgAddress) {
                      setFormValues((prev) => ({
                        ...prev,
                        useOrgAddress: false,
                        pickupAddress: e.target.value,
                      }));
                    }
                  }}
                  placeholder="Enter complete pickup address"
                  className={`${inputClass(errors.pickupAddress)} min-h-[72px]`}
                />
                {errors.pickupAddress && (
                  <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                    {errors.pickupAddress}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contactPerson"
                  className="mb-1.5 block text-sm font-medium text-[#1F2937]"
                >
                  Contact Person
                </label>
                <input
                  id="contactPerson"
                  type="text"
                  value={formValues.contactPerson}
                  onChange={(e) => updateField('contactPerson', e.target.value)}
                  placeholder="Kitchen coordinator name"
                  className={inputClass(errors.contactPerson)}
                />
                {errors.contactPerson && (
                  <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                    {errors.contactPerson}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contactPhone"
                  className="mb-1.5 block text-sm font-medium text-[#1F2937]"
                >
                  Contact Number
                </label>
                <input
                  id="contactPhone"
                  type="tel"
                  inputMode="numeric"
                  value={formValues.contactPhone}
                  onChange={(e) => updateField('contactPhone', e.target.value)}
                  placeholder="10-digit mobile number"
                  className={inputClass(errors.contactPhone)}
                />
                {errors.contactPhone && (
                  <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                    {errors.contactPhone}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="pickupInstructions"
                  className="mb-1.5 flex items-center justify-between text-sm font-medium text-[#1F2937]"
                >
                  <span>Pickup Instructions</span>
                  <span className="text-xs font-normal text-[#6B7280]">Optional</span>
                </label>
                <input
                  id="pickupInstructions"
                  type="text"
                  value={formValues.pickupInstructions}
                  onChange={(e) =>
                    updateField('pickupInstructions', e.target.value)
                  }
                  placeholder="e.g. Enter via Gate 2; bring insulated crates"
                  className={inputClass()}
                />
              </div>
            </div>
          </section>

          {/* Section C: Food Image */}
          <section className="rounded-2xl border border-[#166534]/12 bg-white p-5 shadow-soft sm:p-6">
            <div className="flex items-center gap-2.5 border-b border-gray-100 pb-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#ECFDF5] font-heading text-xs font-bold text-[#166534]">
                C
              </span>
              <div>
                <h2 className="font-heading text-base font-bold text-[#052E16]">
                  Food Image
                </h2>
                <p className="text-xs text-[#6B7280]">
                  Upload a clear photo so NGOs can verify container &amp; meal state.
                </p>
              </div>
            </div>

            <div className="mt-5">
              <ImageUpload
                imageUrl={formValues.imageUrl}
                kitchenId={kitchenId}
                onChange={(url) => updateField('imageUrl', url)}
                disabled={isSubmitting}
              />
            </div>
          </section>

          {/* Section D: Food Safety Checklist */}
          <section className="rounded-2xl border border-[#166534]/12 bg-white p-5 shadow-soft sm:p-6">
            <div className="flex items-center gap-2.5 border-b border-gray-100 pb-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#ECFDF5] font-heading text-xs font-bold text-[#166534]">
                D
              </span>
              <div>
                <h2 className="font-heading text-base font-bold text-[#052E16]">
                  Food Safety Checklist
                </h2>
                <p className="text-xs text-[#6B7280]">
                  All five declarations are required before publishing.
                </p>
              </div>
            </div>

            <div className="mt-5">
              <FoodSafetyChecklist
                declarations={formValues.safetyDeclarations}
                allergenInfo={formValues.allergenInfo}
                onToggleDeclaration={handleToggleDeclaration}
                onAllergenChange={(val) => updateField('allergenInfo', val)}
                error={errors.safetyDeclarations}
                disabled={isSubmitting}
              />
            </div>
          </section>
        </div>

        {/* Right Sticky Section E: NGO Marketplace Preview & Form Actions */}
        <div className="xl:col-span-4">
          <div className="space-y-5 xl:sticky xl:top-24">
            <section className="rounded-2xl border border-[#166534]/12 bg-white p-5 shadow-soft">
              <div className="flex items-center justify-between gap-2 border-b border-gray-100 pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#ECFDF5] font-heading text-xs font-bold text-[#166534]">
                    E
                  </span>
                  <h2 className="font-heading text-sm font-bold text-[#052E16]">
                    NGO Marketplace Preview
                  </h2>
                </div>
                <Sparkles className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
              </div>

              <div className="mt-4">{previewCard}</div>

              <p className="mt-3 text-[11px] leading-relaxed text-[#6B7280]">
                Upon publishing, status starts as <strong>Available</strong> and
                verified nearby NGOs are notified by the backend.
              </p>

              {/* Form Actions */}
              <div className="mt-5 space-y-2.5 border-t border-gray-100 pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#166534] px-5 py-3 font-heading text-sm font-semibold text-white shadow-soft transition-colors hover:bg-[#052E16] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Publishing Donation...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Publish Donation</span>
                    </>
                  )}
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={() => setPreviewModalOpen(true)}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[#166534]/25 bg-[#ECFDF5]/60 px-3 py-2 text-xs font-semibold text-[#166534] transition-colors hover:bg-[#ECFDF5]"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Preview Donation</span>
                  </button>

                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={handleReset}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-[#4B5563] transition-colors hover:bg-gray-50"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset Form</span>
                  </button>
                </div>
              </div>
            </section>
          </div>
        </div>
      </form>

      {/* Full Marketplace Preview Modal */}
      {previewModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="marketplace-preview-title"
        >
          <div
            aria-hidden="true"
            onClick={() => setPreviewModalOpen(false)}
            className="fixed inset-0 bg-[#052E16]/60 backdrop-blur-sm"
          />
          <div className="relative z-10 w-full max-w-md rounded-3xl border border-[#166534]/15 bg-[#F8FAF9] p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Utensils className="h-4 w-4 text-[#166534]" aria-hidden="true" />
                <h3
                  id="marketplace-preview-title"
                  className="font-heading text-base font-bold text-[#052E16]"
                >
                  NGO Marketplace Card Preview
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewModalOpen(false)}
                aria-label="Close preview"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 bg-white text-[#6B7280] hover:bg-gray-100"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            {previewCard}
          </div>
        </div>
      )}
    </>
  );
}
