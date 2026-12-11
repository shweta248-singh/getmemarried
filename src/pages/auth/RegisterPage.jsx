import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Users,
  Lock,
  User,
  Mail,
  Phone,
  Calendar,
  Sparkles,
  Check,
  ArrowRight,
  Globe2,
  HeartHandshake,
} from 'lucide-react';
import Button from '../../components/ui/Button';
import LegalModal from '../../components/common/LegalModal';
import {
  calculateAgeFromDob,
  getMaxDobForAdult,
  validateOnboardingForm,
  validateRegistrationForm,
} from '../../utils/validation';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { syncRegisteredUserToShared } from '../../services/sharedDemoWorkflow';
import './AuthPages.css';

const INITIAL_VALUES = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  gender: '',
  dob: '',
  acceptTerms: false,
};

const INITIAL_ONBOARDING = {
  country: 'India',
  state: '',
  city: '',
  religion: '',
  denomination: '',
  ethnicity: '',
  maritalStatus: 'Never Married',
  childrenCount: '0',
  marriageIntention: 'Within 6–12 Months',
};

const PILLAR_ICONS = [ShieldCheck, Users, Lock];

export default function RegisterPage() {
  const { t } = useLanguage();
  const copy = t.auth.register;
  const navigate = useNavigate();

  useDocumentTitle(`${copy.heading} — GetMeMarried`, copy.subheading);

  const { user, register, updateSessionUser, logout } = useAuth();
  const [values, setValues] = useState(INITIAL_VALUES);
  const [onboarding, setOnboarding] = useState(INITIAL_ONBOARDING);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [onboardingErrors, setOnboardingErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [securityFocused, setSecurityFocused] = useState(false);
  const [loading, setLoading] = useState(false);
  const [legalModal, setLegalModal] = useState(null);

  const maxAdultDob = useMemo(() => getMaxDobForAdult(18), []);
  const calculatedAge = useMemo(() => calculateAgeFromDob(values.dob), [values.dob]);

  const personalReady = Boolean(
    values.firstName.trim() &&
      values.lastName.trim() &&
      values.email.trim() &&
      values.phone.trim() &&
      values.gender &&
      values.dob
  );

  const needsOnboarding = Boolean(user && user.onboardingCompleted === false);
  const activeStep =
    user && !needsOnboarding
      ? 3
      : needsOnboarding || securityFocused || values.password || personalReady
        ? 2
        : 1;

  const passwordChecks = useMemo(
    () => [
      { label: copy.passwordRules.len, met: values.password.length >= 8 },
      { label: copy.passwordRules.upper, met: /[A-Z]/.test(values.password) },
      { label: copy.passwordRules.lower, met: /[a-z]/.test(values.password) },
      { label: copy.passwordRules.num, met: /[0-9]/.test(values.password) },
    ],
    [values.password, copy.passwordRules]
  );

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    const validationErrors = validateRegistrationForm(values, t.validation);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      await register(values);
      setValues(INITIAL_VALUES);
      setErrors({});
      navigate('/dater/dashboard', { replace: true });
    } catch (err) {
      if (err?.errors && typeof err.errors === 'object') {
        setErrors((prev) => ({ ...prev, ...err.errors }));
      }
      setApiError(
        err?.message || 'Registration could not be completed. Please review your details and try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleOnboardingChange = (e) => {
    const { name, value } = e.target;
    setOnboarding((prev) => ({ ...prev, [name]: value }));
    if (onboardingErrors[name]) {
      setOnboardingErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleOnboardingSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateOnboardingForm(onboarding);
    if (Object.keys(validationErrors).length > 0) {
      setOnboardingErrors(validationErrors);
      return;
    }

    const cleanedProfile = {
      country: onboarding.country.trim(),
      state: onboarding.state.trim(),
      city: onboarding.city.trim(),
      religion: onboarding.religion.trim(),
      denomination: onboarding.denomination.trim() || 'Not Specified',
      ethnicity: onboarding.ethnicity.trim() || 'Not Specified',
      maritalStatus: onboarding.maritalStatus,
      childrenCount: onboarding.childrenCount,
      marriageIntention: onboarding.marriageIntention,
    };

    await updateSessionUser(
      {
        ...cleanedProfile,
        onboardingProfile: cleanedProfile,
        onboardingCompleted: true,
        journeyStage: 'Active Dater Member',
      },
      true
    );
    try {
      syncRegisteredUserToShared({
        ...user,
        onboardingProfile: cleanedProfile,
      });
    } catch {
      // Ignore sync warning
    }
    navigate('/dater/dashboard');
  };

  const handleSkipOnboarding = async () => {
    await updateSessionUser(
      {
        onboardingCompleted: true,
        journeyStage: 'Profile Completion Pending',
      },
      true
    );
    navigate('/dater/profile');
  };

  return (
    <section className="auth-page">
      <div className="auth-page__backdrop" aria-hidden="true">
        <img
          src="/assets/images/about-heritage.jpg"
          alt=""
          className="auth-page__backdrop-img"
        />
        <div className="auth-page__backdrop-veil" />
      </div>

      <div className="container auth-page__container">
        <motion.div
          className="auth-shell auth-shell--register"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <aside className="auth-aside">
            <img
              src="/assets/images/register-couple.jpg"
              alt="Smiling Indian bride and groom in traditional wedding attire"
              className="auth-aside__bg"
            />
            <div className="auth-aside__scrim" aria-hidden="true" />

            <div className="auth-aside__content">
              <span className="auth-aside__eyebrow">{copy.eyebrow}</span>
              <h2 className="auth-aside__title">
                {copy.asideTitleLead}
                <span className="auth-aside__title-accent">{copy.asideTitleAccent}</span>
              </h2>
              <p className="auth-aside__text">{copy.asideText}</p>

              <div className="auth-aside__pillars">
                {copy.trustPillars.map((label, idx) => {
                  const Icon = PILLAR_ICONS[idx] || ShieldCheck;
                  return (
                    <div key={label} className="auth-aside__pillar">
                      <span className="auth-aside__pillar-icon" aria-hidden="true">
                        <Icon size={15} />
                      </span>
                      <span>{label}</span>
                    </div>
                  );
                })}
              </div>

              <div className="auth-aside__trust-line">
                <span>{copy.trustFooter}</span>
              </div>
            </div>

            <div className="auth-aside__curve" aria-hidden="true" />
          </aside>

          <div className="auth-card">
            <div className="auth-card__header">
              <h1>{copy.heading}</h1>
              <p>{copy.subheading}</p>
            </div>

            {/* 3-Step Visual Journey Stepper */}
            <div className="auth-stepper" aria-label="Registration Steps">
              {copy.stepper.map((label, idx) => {
                const stepNum = idx + 1;
                const isDone = activeStep > stepNum || (Boolean(user) && !needsOnboarding);
                const isActive = activeStep === stepNum && (!user || needsOnboarding);
                return (
                  <div key={label} style={{ display: 'contents' }}>
                    <div
                      className={`auth-stepper__item ${
                        isActive ? 'auth-stepper__item--active' : ''
                      } ${isDone ? 'auth-stepper__item--done' : ''}`}
                    >
                      <span className="auth-stepper__circle">
                        {isDone ? <Check size={13} strokeWidth={2.5} /> : stepNum}
                      </span>
                      <span className="auth-stepper__label">{label}</span>
                    </div>
                    {idx < copy.stepper.length - 1 && (
                      <div
                        className={`auth-stepper__line ${
                          activeStep > stepNum ? 'auth-stepper__line--active' : ''
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {needsOnboarding ? (
              <form className="auth-form" onSubmit={handleOnboardingSubmit} noValidate>
                <div className="auth-demo-notice">
                  <Sparkles size={16} aria-hidden="true" />
                  <span>
                    Step 2 Onboarding for <strong>{user.firstName} {user.lastName}</strong>. Complete
                    your location, background, and intention details.
                  </span>
                </div>

                <h3 className="auth-section-title">
                  <Globe2 size={16} aria-hidden="true" />
                  <span>Location &amp; Background</span>
                </h3>

                <div className="auth-row-2">
                  <div className="auth-field">
                    <label htmlFor="onb-country">Country *</label>
                    <input
                      id="onb-country"
                      name="country"
                      value={onboarding.country}
                      onChange={handleOnboardingChange}
                      placeholder="e.g., India"
                    />
                    {onboardingErrors.country && (
                      <span className="auth-error">{onboardingErrors.country}</span>
                    )}
                  </div>

                  <div className="auth-field">
                    <label htmlFor="onb-state">State / Province *</label>
                    <input
                      id="onb-state"
                      name="state"
                      value={onboarding.state}
                      onChange={handleOnboardingChange}
                      placeholder="e.g., Maharashtra"
                    />
                    {onboardingErrors.state && (
                      <span className="auth-error">{onboardingErrors.state}</span>
                    )}
                  </div>
                </div>

                <div className="auth-row-2">
                  <div className="auth-field">
                    <label htmlFor="onb-city">City *</label>
                    <input
                      id="onb-city"
                      name="city"
                      value={onboarding.city}
                      onChange={handleOnboardingChange}
                      placeholder="e.g., Mumbai"
                    />
                    {onboardingErrors.city && (
                      <span className="auth-error">{onboardingErrors.city}</span>
                    )}
                  </div>

                  <div className="auth-field">
                    <label htmlFor="onb-religion">Religion *</label>
                    <input
                      id="onb-religion"
                      name="religion"
                      value={onboarding.religion}
                      onChange={handleOnboardingChange}
                      placeholder="e.g., Hindu, Muslim, Christian, Sikh..."
                    />
                    {onboardingErrors.religion && (
                      <span className="auth-error">{onboardingErrors.religion}</span>
                    )}
                  </div>
                </div>

                <div className="auth-row-2">
                  <div className="auth-field">
                    <label htmlFor="onb-denomination">Denomination</label>
                    <input
                      id="onb-denomination"
                      name="denomination"
                      value={onboarding.denomination}
                      onChange={handleOnboardingChange}
                      placeholder="e.g., Vaishnav, Sunni, Protestant"
                    />
                  </div>

                  <div className="auth-field">
                    <label htmlFor="onb-ethnicity">Ethnicity</label>
                    <input
                      id="onb-ethnicity"
                      name="ethnicity"
                      value={onboarding.ethnicity}
                      onChange={handleOnboardingChange}
                      placeholder="e.g., Gujarati, Punjabi, South Indian"
                    />
                  </div>
                </div>

                <h3 className="auth-section-title">
                  <HeartHandshake size={16} aria-hidden="true" />
                  <span>Marital Readiness &amp; Intention</span>
                </h3>

                <div className="auth-row-2">
                  <div className="auth-field">
                    <label htmlFor="onb-maritalStatus">Marital Status *</label>
                    <select
                      id="onb-maritalStatus"
                      name="maritalStatus"
                      value={onboarding.maritalStatus}
                      onChange={handleOnboardingChange}
                    >
                      <option value="Never Married">Never Married</option>
                      <option value="Divorced">Divorced</option>
                      <option value="Widowed">Widowed</option>
                    </select>
                    {onboardingErrors.maritalStatus && (
                      <span className="auth-error">{onboardingErrors.maritalStatus}</span>
                    )}
                  </div>

                  <div className="auth-field">
                    <label htmlFor="onb-childrenCount">Number of Children</label>
                    <select
                      id="onb-childrenCount"
                      name="childrenCount"
                      value={onboarding.childrenCount}
                      onChange={handleOnboardingChange}
                    >
                      <option value="0">0 (None)</option>
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3+">3+</option>
                    </select>
                  </div>
                </div>

                <div className="auth-field">
                  <label htmlFor="onb-marriageIntention">Marriage Intention *</label>
                  <select
                    id="onb-marriageIntention"
                    name="marriageIntention"
                    value={onboarding.marriageIntention}
                    onChange={handleOnboardingChange}
                  >
                    <option value="Within 3–6 Months">Within 3–6 Months</option>
                    <option value="Within 6–12 Months">Within 6–12 Months</option>
                    <option value="Within 1–2 Years">Within 1–2 Years</option>
                    <option value="Ready After Proper Alignment">Ready After Proper Alignment</option>
                  </select>
                  {onboardingErrors.marriageIntention && (
                    <span className="auth-error">{onboardingErrors.marriageIntention}</span>
                  )}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', marginTop: '0.25rem' }}>
                  <Button
                    type="submit"
                    variant="black"
                    size="md"
                    icon={ArrowRight}
                    className="auth-submit-gold"
                    style={{ flex: '1 1 220px' }}
                  >
                    Save &amp; Open Dater Panel
                  </Button>
                  <Button type="button" variant="outline" size="md" onClick={handleSkipOnboarding}>
                    Complete in Profile Later
                  </Button>
                </div>
              </form>
            ) : user ? (
              <div className="auth-success-box" role="status">
                <div className="auth-success-box__head">
                  <CheckCircle2 size={26} />
                  <h2>
                    {copy.welcomePrefix} {user.firstName}!
                  </h2>
                </div>
                <p>{copy.welcomeBody}</p>
                <div className="auth-success-box__summary">
                  <div>
                    <span>{copy.memberName}</span>
                    <strong>
                      {user.firstName} {user.lastName}
                    </strong>
                  </div>
                  <div>
                    <span>{copy.assignedRole}</span>
                    <strong>{user.role}</strong>
                  </div>
                  <div>
                    <span>{copy.calculatedAge}</span>
                    <strong>
                      {user.age ? `${user.age} ${copy.ageVerifiedSuffix}` : 'Frontend Demo Auth'}
                    </strong>
                  </div>
                </div>
                <div className="auth-success-box__actions">
                  <Button to="/dater/dashboard" variant="gold" icon={ArrowRight}>
                    Open Dater Panel
                  </Button>
                  <Button to="/" variant="primary">
                    {copy.returnHome}
                  </Button>
                  <Button variant="outline" onClick={logout}>
                    {copy.registerAnother}
                  </Button>
                </div>
              </div>
            ) : (
              <form className="auth-form" onSubmit={handleSubmit} noValidate>
                {apiError && (
                  <div className="auth-alert auth-alert--error" role="alert">
                    <AlertCircle size={17} aria-hidden="true" />
                    <span>{apiError}</span>
                  </div>
                )}
                <div className="auth-section-title">
                  <Sparkles size={15} aria-hidden="true" />
                  <span>{copy.personalInfoHeading}</span>
                </div>

                <div className="auth-row-2">
                  <div className="auth-field">
                    <label htmlFor="reg-firstName">{copy.firstNameLabel}</label>
                    <div className="auth-input-wrap auth-input-wrap--leading">
                      <span className="auth-input-icon" aria-hidden="true">
                        <User size={15} />
                      </span>
                      <input
                        id="reg-firstName"
                        name="firstName"
                        type="text"
                        autoComplete="given-name"
                        value={values.firstName}
                        onChange={handleChange}
                        placeholder={copy.firstNamePlaceholder}
                        aria-invalid={Boolean(errors.firstName)}
                      />
                    </div>
                    {errors.firstName && <span className="auth-error">{errors.firstName}</span>}
                  </div>

                  <div className="auth-field">
                    <label htmlFor="reg-lastName">{copy.lastNameLabel}</label>
                    <div className="auth-input-wrap auth-input-wrap--leading">
                      <span className="auth-input-icon" aria-hidden="true">
                        <User size={15} />
                      </span>
                      <input
                        id="reg-lastName"
                        name="lastName"
                        type="text"
                        autoComplete="family-name"
                        value={values.lastName}
                        onChange={handleChange}
                        placeholder={copy.lastNamePlaceholder}
                        aria-invalid={Boolean(errors.lastName)}
                      />
                    </div>
                    {errors.lastName && <span className="auth-error">{errors.lastName}</span>}
                  </div>
                </div>

                <div className="auth-row-2">
                  <div className="auth-field">
                    <label htmlFor="reg-email">{copy.emailLabel}</label>
                    <div className="auth-input-wrap auth-input-wrap--leading">
                      <span className="auth-input-icon" aria-hidden="true">
                        <Mail size={15} />
                      </span>
                      <input
                        id="reg-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={handleChange}
                        placeholder={copy.emailPlaceholder}
                        aria-invalid={Boolean(errors.email)}
                      />
                    </div>
                    {errors.email && <span className="auth-error">{errors.email}</span>}
                  </div>

                  <div className="auth-field">
                    <label htmlFor="reg-phone">{copy.phoneLabel}</label>
                    <div className="auth-input-wrap auth-input-wrap--leading">
                      <span className="auth-input-icon" aria-hidden="true">
                        <Phone size={15} />
                      </span>
                      <input
                        id="reg-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={values.phone}
                        onChange={handleChange}
                        placeholder={copy.phonePlaceholder}
                        aria-invalid={Boolean(errors.phone)}
                      />
                    </div>
                    {errors.phone && <span className="auth-error">{errors.phone}</span>}
                  </div>
                </div>

                <div className="auth-row-2">
                  <div className="auth-field">
                    <label htmlFor="reg-gender">{copy.genderLabel}</label>
                    <div className="auth-input-wrap auth-input-wrap--leading">
                      <span className="auth-input-icon" aria-hidden="true">
                        <Users size={15} />
                      </span>
                      <select
                        id="reg-gender"
                        name="gender"
                        value={values.gender}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.gender)}
                      >
                        <option value="">{copy.genderPlaceholder}</option>
                        {copy.genderOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    {errors.gender && <span className="auth-error">{errors.gender}</span>}
                  </div>

                  <div className="auth-field">
                    <label htmlFor="reg-dob">{copy.dobLabel}</label>
                    <div className="auth-input-wrap auth-input-wrap--leading">
                      <span className="auth-input-icon" aria-hidden="true">
                        <Calendar size={15} />
                      </span>
                      <input
                        id="reg-dob"
                        name="dob"
                        type="date"
                        max={maxAdultDob}
                        value={values.dob}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.dob)}
                      />
                    </div>
                    {values.dob && calculatedAge !== null && (
                      <div
                        className={`auth-age-pill ${
                          calculatedAge >= 18
                            ? 'auth-age-pill--valid'
                            : 'auth-age-pill--invalid'
                        }`}
                      >
                        {calculatedAge >= 18 ? (
                          <>
                            <CheckCircle2 size={13} aria-hidden="true" />
                            <span>{copy.ageEligible(calculatedAge)}</span>
                          </>
                        ) : (
                          <>
                            <AlertCircle size={13} aria-hidden="true" />
                            <span>{copy.ageUnderage(calculatedAge)}</span>
                          </>
                        )}
                      </div>
                    )}
                    {errors.dob && <span className="auth-error">{errors.dob}</span>}
                  </div>
                </div>

                <div className="auth-section-title">
                  <Lock size={14} aria-hidden="true" />
                  <span>{copy.securityHeading}</span>
                </div>

                <div className="auth-row-2">
                  <div className="auth-field">
                    <label htmlFor="reg-password">{copy.passwordLabel}</label>
                    <div className="auth-input-wrap auth-input-wrap--leading auth-input-wrap--trailing">
                      <span className="auth-input-icon" aria-hidden="true">
                        <Lock size={15} />
                      </span>
                      <input
                        id="reg-password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="new-password"
                        value={values.password}
                        onFocus={() => setSecurityFocused(true)}
                        onBlur={() => setSecurityFocused(false)}
                        onChange={handleChange}
                        placeholder={copy.passwordPlaceholder}
                        aria-invalid={Boolean(errors.password)}
                      />
                      <button
                        type="button"
                        className="auth-eye-btn"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                      </button>
                    </div>
                    {errors.password && <span className="auth-error">{errors.password}</span>}
                  </div>

                  <div className="auth-field">
                    <label htmlFor="reg-confirmPassword">{copy.confirmPasswordLabel}</label>
                    <div className="auth-input-wrap auth-input-wrap--leading auth-input-wrap--trailing">
                      <span className="auth-input-icon" aria-hidden="true">
                        <Lock size={15} />
                      </span>
                      <input
                        id="reg-confirmPassword"
                        name="confirmPassword"
                        type={showConfirmPassword ? 'text' : 'password'}
                        autoComplete="new-password"
                        value={values.confirmPassword}
                        onFocus={() => setSecurityFocused(true)}
                        onBlur={() => setSecurityFocused(false)}
                        onChange={handleChange}
                        placeholder={copy.confirmPasswordPlaceholder}
                        aria-invalid={Boolean(errors.confirmPassword)}
                      />
                      <button
                        type="button"
                        className="auth-eye-btn"
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                        aria-label={
                          showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'
                        }
                      >
                        {showConfirmPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                      </button>
                    </div>
                    {errors.confirmPassword && (
                      <span className="auth-error">{errors.confirmPassword}</span>
                    )}
                  </div>
                </div>

                <div className="auth-password-rules" aria-label="Password requirements">
                  {passwordChecks.map((rule) => (
                    <span
                      key={rule.label}
                      className={`auth-rule ${rule.met ? 'auth-rule--met' : ''}`}
                    >
                      <span className="auth-rule__badge" aria-hidden="true">
                        <Check size={10} strokeWidth={3} />
                      </span>
                      <span>{rule.label}</span>
                    </span>
                  ))}
                </div>

                <div>
                  <label className="auth-checkbox">
                    <input
                      type="checkbox"
                      name="acceptTerms"
                      checked={values.acceptTerms}
                      onChange={handleChange}
                    />
                    <span>
                      {copy.termsPrefix}{' '}
                      <button
                        type="button"
                        className="auth-checkbox-link"
                        onClick={() => setLegalModal('terms')}
                      >
                        {t.footer.links.terms}
                      </button>{' '}
                      {copy.termsAnd}{' '}
                      <button
                        type="button"
                        className="auth-checkbox-link"
                        onClick={() => setLegalModal('privacy')}
                      >
                        {t.footer.links.privacy}
                      </button>
                      .
                    </span>
                  </label>
                  {errors.acceptTerms && <span className="auth-error">{errors.acceptTerms}</span>}
                </div>

                <Button
                  type="submit"
                  variant="black"
                  size="md"
                  fullWidth
                  loading={loading}
                  icon={ArrowRight}
                  className="auth-submit-gold"
                >
                  {loading ? copy.submitting : copy.submit}
                </Button>
              </form>
            )}

            <div className="auth-card__footer-row">
              <p className="auth-switch">
                {copy.switchPrompt} <Link to="/login">{copy.switchAction}</Link>
              </p>
              <span className="auth-preview-caption">{copy.demoNotice}</span>
            </div>
          </div>
        </motion.div>
      </div>

      <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
    </section>
  );
}
