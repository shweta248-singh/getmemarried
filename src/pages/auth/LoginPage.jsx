import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  ArrowRight,
  Lock,
  UserCheck,
} from 'lucide-react';
import Button from '../../components/ui/Button';
import { validateLoginForm } from '../../utils/validation';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import {
  DEMO_ACCOUNTS,
  USER_ROLES,
  getDefaultRouteForRole,
} from '../../services/mockAuthService';
import './AuthPages.css';

export default function LoginPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  useDocumentTitle(
    `${t.auth.login.heading} — GetMeMarried`,
    t.auth.login.subheading
  );

  const { user, login, loginWithDemoRole, logout } = useAuth();
  const [values, setValues] = useState({
    email: '',
    password: '',
    rememberMe: true,
  });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const redirectedFrom = location.state?.from;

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
    const validationErrors = validateLoginForm(values, t.validation);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      const session = await login(values);
      navigate(getDefaultRouteForRole(session.role), { replace: true });
    } catch (err) {
      setApiError(err?.message || 'Unable to sign in. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickRoleLogin = async (role) => {
    setApiError('');
    setLoading(true);
    try {
      const session = await loginWithDemoRole(role);
      navigate(getDefaultRouteForRole(session.role), { replace: true });
    } finally {
      setLoading(false);
    }
  };

  const copy = t.auth.login;
  const roleEntries = [
    { role: USER_ROLES.DATER, label: 'Dater' },
    { role: USER_ROLES.GUARDIAN, label: 'Guardian' },
    { role: USER_ROLES.VERIFICATION_TEAM, label: 'Verification' },
    { role: USER_ROLES.SUPER_ADMIN, label: 'Super Admin' },
  ];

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
          className="auth-shell auth-shell--login"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <aside className="auth-aside">
            <img
              src="/assets/images/hero-wedding-poster.jpg"
              alt=""
              className="auth-aside__bg"
            />
            <div className="auth-aside__scrim" aria-hidden="true" />
            <div className="auth-aside__content">
              <span className="auth-aside__eyebrow">{copy.eyebrow}</span>
              <h2 className="auth-aside__title">{copy.asideTitle}</h2>
              <p className="auth-aside__text">{copy.asideText}</p>
              <ul className="auth-aside__list">
                {copy.asideBullets.map((bullet) => (
                  <li key={bullet}>
                    <CheckCircle2 size={17} aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="auth-aside__footer">
              <ShieldCheck size={18} aria-hidden="true" />
              <span>{copy.asideFooter}</span>
            </div>
            <div className="auth-aside__curve" aria-hidden="true" />
          </aside>

          <div className="auth-card">
            <div className="auth-card__header">
              <h1>{copy.heading}</h1>
              <p>{copy.subheading}</p>
            </div>

            {redirectedFrom && !user && (
              <div className="auth-demo-notice" style={{ borderColor: 'rgba(184, 137, 85, 0.55)' }}>
                <Lock size={16} aria-hidden="true" />
                <span>
                  Sign in with an authorized account to access <code>{redirectedFrom}</code>.
                </span>
              </div>
            )}

            {user ? (
              <div className="auth-success-box" role="status">
                <div className="auth-success-box__head">
                  <CheckCircle2 size={26} />
                  <h2>{copy.activeTitle}</h2>
                </div>
                <p>
                  {copy.activeBody} <strong>{user.email}</strong>.
                </p>
                <div className="auth-success-box__summary">
                  <div>
                    <span>{copy.roleLabel}</span>
                    <strong>{user.role}</strong>
                  </div>
                  <div>
                    <span>{copy.stageLabel}</span>
                    <strong>{user.journeyStage}</strong>
                  </div>
                  <div>
                    <span>{copy.modeLabel}</span>
                    <strong>Frontend Demo Auth</strong>
                  </div>
                </div>
                <div className="auth-success-box__actions">
                  <Button to={getDefaultRouteForRole(user.role)} variant="gold" icon={ArrowRight}>
                    Open {user.role} Panel
                  </Button>
                  <Button to="/" variant="primary">
                    {copy.exploreHome}
                  </Button>
                  <Button variant="outline" onClick={logout}>
                    {copy.signOutPreview}
                  </Button>
                </div>
              </div>
            ) : (
              <>
                {apiError && (
                  <div className="auth-alert auth-alert--error" role="alert">
                    <AlertCircle size={17} aria-hidden="true" />
                    <span>{apiError}</span>
                  </div>
                )}

                <form className="auth-form" onSubmit={handleSubmit} noValidate>
                  <div className="auth-field">
                    <label htmlFor="login-email">{copy.emailLabel}</label>
                    <input
                      id="login-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={handleChange}
                      placeholder={copy.emailPlaceholder}
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && <span className="auth-error">{errors.email}</span>}
                  </div>

                  <div className="auth-field">
                    <label htmlFor="login-password">{copy.passwordLabel}</label>
                    <div className="auth-input-wrap">
                      <input
                        id="login-password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="current-password"
                        value={values.password}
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
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                    {errors.password && <span className="auth-error">{errors.password}</span>}
                  </div>

                  <div className="auth-inline-row">
                    <label className="auth-checkbox">
                      <input
                        type="checkbox"
                        name="rememberMe"
                        checked={values.rememberMe}
                        onChange={handleChange}
                      />
                      <span>{copy.remember}</span>
                    </label>

                    <Link to="/forgot-password" className="auth-muted-action">
                      {copy.forgot}
                    </Link>
                  </div>

                  <Button type="submit" variant="primary" size="md" fullWidth loading={loading}>
                    {loading ? copy.submitting : copy.submit}
                  </Button>
                </form>

                <div
                  style={{
                    marginTop: '0.95rem',
                    paddingTop: '0.85rem',
                    borderTop: '1px solid var(--color-border-light)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      color: 'var(--text-heading)',
                      marginBottom: '0.5rem',
                    }}
                  >
                    <UserCheck size={14} style={{ color: 'var(--color-champagne-gold)' }} />
                    <span>Quick Panel Access (Frontend Demo Mode)</span>
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: '0.45rem',
                    }}
                  >
                    {roleEntries.map(({ role, label }) => {
                      const acc = DEMO_ACCOUNTS[role];
                      return (
                        <button
                          key={role}
                          type="button"
                          disabled={loading}
                          onClick={() => handleQuickRoleLogin(role)}
                          title={`${acc.email} / ${acc.password}`}
                          style={{
                            padding: '0.5rem 0.65rem',
                            borderRadius: '8px',
                            border: '1px solid var(--color-border-gold)',
                            backgroundColor: 'var(--bg-surface)',
                            color: 'var(--text-heading)',
                            fontSize: '0.76rem',
                            fontWeight: 600,
                            cursor: 'pointer',
                            textAlign: 'left',
                          }}
                        >
                          {label} Panel
                          <span
                            style={{
                              display: 'block',
                              fontSize: '0.67rem',
                              fontWeight: 400,
                              color: 'var(--text-muted)',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {acc.firstName} {acc.lastName}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            <p className="auth-switch auth-switch--standalone">
              {copy.switchPrompt} <Link to="/register">{copy.switchAction}</Link>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
