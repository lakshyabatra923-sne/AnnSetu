import { USER_ROLES } from '../constants/roles';

export const REGISTRATION_STEPS = [
  { id: 1, title: 'Personal Details', shortTitle: 'Personal' },
  { id: 2, title: 'Organisation Details', shortTitle: 'Organisation' },
  { id: 3, title: 'Account Security', shortTitle: 'Security' },
];

export const KITCHEN_TYPES = [
  'College / University Hostel',
  'Institutional / Corporate Canteen',
  'Hotel / Restaurant / Catering',
  'Temple / Community Kitchen',
  'Hospital / Healthcare Kitchen',
  'Cloud / Central Kitchen',
  'Other Food Service',
];

export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MOBILE_REGEX = /^[6-9]\d{9}$/;
const PIN_CODE_REGEX = /^[1-9]\d{5}$/;
const NGO_REG_REGEX = /^[A-Za-z0-9/\-.\s]{4,40}$/;

/**
 * Normalizes an Indian mobile input by stripping spaces, hyphens, and optional +91 prefix.
 */
export function normalizeIndianMobile(rawValue = '') {
  const digitsOnly = rawValue.replace(/\D/g, '');
  if (digitsOnly.length === 12 && digitsOnly.startsWith('91')) {
    return digitsOnly.slice(2);
  }
  if (digitsOnly.length === 11 && digitsOnly.startsWith('0')) {
    return digitsOnly.slice(1);
  }
  return digitsOnly;
}

/**
 * Evaluates password strength across length and character diversity criteria.
 */
export function evaluatePasswordStrength(password = '') {
  const checks = [
    { id: 'length', label: 'At least 8 characters', met: password.length >= 8 },
    {
      id: 'case',
      label: 'Uppercase & lowercase letters',
      met: /[a-z]/.test(password) && /[A-Z]/.test(password),
    },
    { id: 'number', label: 'At least one number', met: /\d/.test(password) },
    {
      id: 'special',
      label: 'Special character (e.g. !@#$%)',
      met: /[^A-Za-z0-9]/.test(password),
    },
  ];

  const score = checks.filter((check) => check.met).length;

  const strengthLevels = [
    { label: 'Enter password', barColor: 'bg-gray-200', textColor: 'text-[#6B7280]' },
    { label: 'Weak', barColor: 'bg-red-500', textColor: 'text-red-600' },
    { label: 'Fair', barColor: 'bg-amber-500', textColor: 'text-amber-600' },
    { label: 'Good', barColor: 'bg-[#10B981]', textColor: 'text-[#059669]' },
    { label: 'Strong', barColor: 'bg-[#166534]', textColor: 'text-[#166534]' },
  ];

  const level = password ? strengthLevels[score] || strengthLevels[1] : strengthLevels[0];

  return {
    score,
    ...level,
    checks,
  };
}

/**
 * Validates a single registration field with contextual awareness of the current form state.
 */
export function validateRegistrationField(field, value, formValues) {
  const str = typeof value === 'string' ? value.trim() : '';

  switch (field) {
    case 'fullName':
      if (!str) return 'Full name is required.';
      if (str.length < 2) return 'Full name must be at least 2 characters.';
      return '';

    case 'email':
      if (!str) return 'Email address is required.';
      if (!EMAIL_REGEX.test(str)) return 'Please enter a valid email address.';
      return '';

    case 'mobileNumber': {
      if (!str) return 'Mobile number is required.';
      const normalized = normalizeIndianMobile(str);
      if (!MOBILE_REGEX.test(normalized)) {
        return 'Enter a valid 10-digit Indian mobile number.';
      }
      return '';
    }

    case 'kitchenName':
      if (formValues.role !== USER_ROLES.KITCHEN_ADMIN) return '';
      if (!str) return 'Kitchen or institution name is required.';
      if (str.length < 2) return 'Name must be at least 2 characters.';
      return '';

    case 'kitchenType':
      if (formValues.role !== USER_ROLES.KITCHEN_ADMIN) return '';
      if (!str) return 'Please select a kitchen type.';
      return '';

    case 'ngoName':
      if (formValues.role !== USER_ROLES.NGO_ADMIN) return '';
      if (!str) return 'NGO name is required.';
      if (str.length < 2) return 'NGO name must be at least 2 characters.';
      return '';

    case 'ngoRegistrationNumber':
      if (formValues.role !== USER_ROLES.NGO_ADMIN || !str) return '';
      if (!NGO_REG_REGEX.test(str)) {
        return 'Registration number must be 4-40 valid alphanumeric characters.';
      }
      return '';

    case 'dailyMealCapacity': {
      if (formValues.role !== USER_ROLES.NGO_ADMIN) return '';
      if (!str) return 'Daily meal distribution capacity is required.';
      const numeric = Number(str);
      if (!Number.isInteger(numeric) || numeric < 1 || numeric > 100000) {
        return 'Enter a whole number between 1 and 1,00,000 meals/day.';
      }
      return '';
    }

    case 'address':
      if (!str) return 'Complete address is required.';
      if (str.length < 5) return 'Please enter a complete street or locality address.';
      return '';

    case 'city':
      if (!str) return 'City is required.';
      if (str.length < 2) return 'Please enter a valid city name.';
      return '';

    case 'state':
      if (!str) return 'Please select a state or union territory.';
      return '';

    case 'pinCode':
      if (!str) return 'PIN code is required.';
      if (!PIN_CODE_REGEX.test(str)) return 'Enter a valid 6-digit Indian PIN code.';
      return '';

    case 'password': {
      if (!value) return 'Password is required.';
      if (value.length < 8) return 'Password must be at least 8 characters long.';
      if (!/[a-z]/.test(value) || !/[A-Z]/.test(value)) {
        return 'Include both uppercase and lowercase letters.';
      }
      if (!/\d/.test(value)) return 'Include at least one number.';
      return '';
    }

    case 'confirmPassword':
      if (!value) return 'Please confirm your password.';
      if (value !== formValues.password) return 'Passwords do not match.';
      return '';

    default:
      return '';
  }
}

/**
 * Returns the field names belonging to a given step and role.
 */
export function getStepFields(step, role) {
  if (step === 1) {
    return ['fullName', 'email', 'mobileNumber'];
  }

  if (step === 2) {
    const sharedAddressFields = ['address', 'city', 'state', 'pinCode'];
    if (role === USER_ROLES.KITCHEN_ADMIN) {
      return ['kitchenName', 'kitchenType', ...sharedAddressFields];
    }
    return [
      'ngoName',
      'ngoRegistrationNumber',
      ...sharedAddressFields,
      'dailyMealCapacity',
    ];
  }

  return ['password', 'confirmPassword'];
}

/**
 * Validates every field in the specified registration step.
 */
export function validateRegistrationStep(step, formValues) {
  const fields = getStepFields(step, formValues.role);
  const errors = {};

  for (const field of fields) {
    const error = validateRegistrationField(field, formValues[field], formValues);
    if (error) {
      errors[field] = error;
    }
  }

  return {
    errors,
    isValid: Object.keys(errors).length === 0,
  };
}
