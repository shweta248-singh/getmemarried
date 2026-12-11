/**
 * Frontend validation and age utilities for GetMeMarried.
 * Note: Server-side validation will mirror these rules when backend APIs are integrated.
 */

const DEFAULT_MESSAGES = {
  firstNameRequired: 'First name is required.',
  firstNameMin: 'First name must be at least 2 characters.',
  lastNameRequired: 'Last name is required.',
  lastNameMin: 'Last name must be at least 2 characters.',
  emailRequired: 'Email address is required.',
  emailInvalid: 'Please enter a valid email address.',
  phoneRequired: 'Phone number is required.',
  phoneInvalid: 'Please enter a valid phone number (8 to 15 digits).',
  passwordRequired: 'Password is required.',
  passwordMin: 'Password must be at least 8 characters long.',
  passwordLoginMin: 'Password must be at least 6 characters.',
  passwordUpper: 'Include at least one uppercase letter.',
  passwordLower: 'Include at least one lowercase letter.',
  passwordNum: 'Include at least one number.',
  confirmRequired: 'Please confirm your password.',
  confirmMismatch: 'Passwords do not match.',
  genderRequired: 'Please select your gender.',
  dobRequired: 'Date of birth is required.',
  dobInvalid: 'Please enter a valid date of birth.',
  dobUnder18: 'You must be at least 18 years old to register on GetMeMarried.',
  termsRequired: 'Please acknowledge our Terms of Service and Privacy Policy.',
  contactNameRequired: 'Full name is required.',
  contactTopicRequired: 'Please select an inquiry topic.',
  contactMessageRequired: 'Please enter your message.',
  contactMessageMin: 'Please provide at least 20 characters so our team can help.',
};

export function calculateAgeFromDob(dobString) {
  if (!dobString) return null;
  const dob = new Date(dobString);
  if (Number.isNaN(dob.getTime())) return null;

  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const monthDiff = today.getMonth() - dob.getMonth();

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
    age -= 1;
  }

  return age;
}

export function getMaxDobForAdult(minAge = 18) {
  const today = new Date();
  const year = today.getFullYear() - minAge;
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function validateEmail(email, msg = DEFAULT_MESSAGES) {
  const trimmed = (email || '').trim();
  if (!trimmed) return msg.emailRequired;
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!pattern.test(trimmed)) return msg.emailInvalid;
  return '';
}

export function validatePhone(phone, msg = DEFAULT_MESSAGES) {
  const trimmed = (phone || '').trim();
  if (!trimmed) return msg.phoneRequired;
  const digits = trimmed.replace(/[\s\-().+]/g, '');
  if (!/^\d{8,15}$/.test(digits)) {
    return msg.phoneInvalid;
  }
  return '';
}

export function validatePassword(password, msg = DEFAULT_MESSAGES) {
  if (!password) return msg.passwordRequired;
  if (password.length < 8) return msg.passwordMin;
  if (!/[A-Z]/.test(password)) return msg.passwordUpper;
  if (!/[a-z]/.test(password)) return msg.passwordLower;
  if (!/[0-9]/.test(password)) return msg.passwordNum;
  return '';
}

export function validateRegistrationForm(values, messages = DEFAULT_MESSAGES) {
  const msg = { ...DEFAULT_MESSAGES, ...messages };
  const errors = {};

  if (!values.firstName?.trim()) {
    errors.firstName = msg.firstNameRequired;
  } else if (values.firstName.trim().length < 2) {
    errors.firstName = msg.firstNameMin;
  }

  if (!values.lastName?.trim()) {
    errors.lastName = msg.lastNameRequired;
  } else if (values.lastName.trim().length < 2) {
    errors.lastName = msg.lastNameMin;
  }

  const emailError = validateEmail(values.email, msg);
  if (emailError) errors.email = emailError;

  const phoneError = validatePhone(values.phone, msg);
  if (phoneError) errors.phone = phoneError;

  const passwordError = validatePassword(values.password, msg);
  if (passwordError) errors.password = passwordError;

  if (!values.confirmPassword) {
    errors.confirmPassword = msg.confirmRequired;
  } else if (values.password !== values.confirmPassword) {
    errors.confirmPassword = msg.confirmMismatch;
  }

  if (!values.gender) {
    errors.gender = msg.genderRequired;
  }

  if (!values.dob) {
    errors.dob = msg.dobRequired;
  } else {
    const age = calculateAgeFromDob(values.dob);
    if (age === null || age < 0 || age > 110) {
      errors.dob = msg.dobInvalid;
    } else if (age < 18) {
      errors.dob = msg.dobUnder18;
    }
  }

  if (!values.acceptTerms) {
    errors.acceptTerms = msg.termsRequired;
  }

  return errors;
}

export function validateLoginForm(values, messages = DEFAULT_MESSAGES) {
  const msg = { ...DEFAULT_MESSAGES, ...messages };
  const errors = {};
  const emailError = validateEmail(values.email, msg);
  if (emailError) errors.email = emailError;

  if (!values.password) {
    errors.password = msg.passwordRequired;
  } else if (values.password.length < 6) {
    errors.password = msg.passwordLoginMin;
  }

  return errors;
}

export function validateContactForm(values, messages = DEFAULT_MESSAGES) {
  const msg = { ...DEFAULT_MESSAGES, ...messages };
  const errors = {};

  if (!values.name?.trim()) {
    errors.name = msg.contactNameRequired;
  }

  const emailError = validateEmail(values.email, msg);
  if (emailError) errors.email = emailError;

  if (!values.topic) {
    errors.topic = msg.contactTopicRequired;
  }

  if (!values.message?.trim()) {
    errors.message = msg.contactMessageRequired;
  } else if (values.message.trim().length < 20) {
    errors.message = msg.contactMessageMin;
  }

  return errors;
}

export function validateOnboardingForm(values) {
  const errors = {};
  if (!values.country?.trim()) errors.country = 'Country is required.';
  if (!values.state?.trim()) errors.state = 'State / Province is required.';
  if (!values.city?.trim()) errors.city = 'City is required.';
  if (!values.religion?.trim()) errors.religion = 'Religion is required.';
  if (!values.maritalStatus) errors.maritalStatus = 'Marital status is required.';
  if (!values.marriageIntention) errors.marriageIntention = 'Please select your marriage intention timeline.';
  return errors;
}
