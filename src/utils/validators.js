const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[0-9+\s()-]{7,20}$/;

export function validateEmail(value) {
  if (!value.trim()) return 'Email is required.';
  if (!EMAIL_RE.test(value.trim())) return 'Enter a valid email address.';
  return '';
}

export function validatePassword(value, { min = 6 } = {}) {
  if (!value) return 'Password is required.';
  if (value.length < min) return `Password must be at least ${min} characters.`;
  return '';
}

export function validateConfirmPassword(password, confirm) {
  if (!confirm) return 'Please confirm your password.';
  if (password !== confirm) return 'Passwords do not match.';
  return '';
}

export function validateRequired(value, label = 'This field') {
  if (!value || !String(value).trim()) return `${label} is required.`;
  return '';
}

export function validatePhone(value) {
  if (!value.trim()) return 'Phone number is required.';
  if (!PHONE_RE.test(value.trim())) return 'Enter a valid phone number.';
  return '';
}

export function passwordStrength(value) {
  let score = 0;
  if (value.length >= 8) score += 1;
  if (/[A-Z]/.test(value)) score += 1;
  if (/[0-9]/.test(value)) score += 1;
  if (/[^A-Za-z0-9]/.test(value)) score += 1;
  if (score <= 1) return { label: 'Weak', score };
  if (score <= 3) return { label: 'Okay', score };
  return { label: 'Strong', score };
}

/** Runs a map of {field: validatorFn} against a values object; returns {field: message}. */
export function runValidators(values, validatorMap) {
  const errors = {};
  Object.entries(validatorMap).forEach(([field, validate]) => {
    const message = validate(values[field], values);
    if (message) errors[field] = message;
  });
  return errors;
}
