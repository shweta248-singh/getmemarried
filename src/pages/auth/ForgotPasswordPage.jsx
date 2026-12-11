import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import Button from '../../components/ui/Button';
import { useLanguage } from '../../context/LanguageContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import {
  mockRequestPasswordReset,
  mockResetPassword,
  mockVerifyResetOtp,
} from '../../services/mockAuthService';
import { validateEmail, validatePassword } from '../../utils/validation';
import './AuthPages.css';

export default function ForgotPasswordPage() {
  const { t } = useLanguage();
  const fpCopy = t.auth.forgotPassword;

  useDocumentTitle(`${fpCopy.heading} — GetMeMarried`, fpCopy.step1Sub);

  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [demoOtpHint, setDemoOtpHint] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNew, setShowNew] = useState(false);
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const timer = setInterval(() => {
      setCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const handleRequestOtp = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    const err = validateEmail(email, t.validation);
    if (err) {
      setErrorMsg(err);
      return;
    }

    setLoading(true);
    try {
      const res = await mockRequestPasswordReset(email.trim());
      if (!res.accountFound) {
        setErrorMsg('No registered account matched this email in local demo storage.');
        return;
      }
      setCooldown(res.resendCooldownSeconds || 30);
      setDemoOtpHint(res.demoOtp || '');
      setStep(2);
      setSuccessMsg('A 6-digit demo reset code was generated below.');
    } catch (apiErr) {
      setErrorMsg(apiErr?.message || 'Unable to process reset request.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!/^\d{6}$/.test(otp.trim())) {
      setErrorMsg('Please enter the 6-digit OTP code.');
      return;
    }

    setLoading(true);
    try {
      await mockVerifyResetOtp({ email: email.trim(), otp: otp.trim() });
      setDemoOtpHint('');
      setStep(3);
      setSuccessMsg('OTP verified. Choose a strong new password below.');
    } catch (apiErr) {
      setErrorMsg(apiErr?.message || 'Invalid or expired reset OTP.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const passErr = validatePassword(newPassword, t.validation);
    if (passErr) {
      setErrorMsg(passErr);
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMsg(t.validation.confirmMismatch);
      return;
    }

    setLoading(true);
    try {
      await mockResetPassword({ email: email.trim(), newPassword });
      setStep(4);
      setSuccessMsg('Your password has been updated.');
    } catch (apiErr) {
      setErrorMsg(apiErr?.message || 'Could not reset password.');
    } finally {
      setLoading(false);
    }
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
          className="auth-shell auth-shell--login"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <aside className="auth-aside">
            <img
              src="/assets/images/hero-wedding-poster.jpg"
              alt=""
              className="auth-aside__bg"
            />
            <div className="auth-aside__scrim" aria-hidden="true" />
            <div className="auth-aside__content">
              <span className="auth-aside__eyebrow">{fpCopy.eyebrow}</span>
              <h2 className="auth-aside__title">{fpCopy.asideTitle}</h2>
              <p className="auth-aside__text">{fpCopy.asideText}</p>
            </div>
            <div className="auth-aside__footer">
              <ShieldCheck size={18} aria-hidden="true" />
              <span>{fpCopy.asideFooter}</span>
            </div>
            <div className="auth-aside__curve" aria-hidden="true" />
          </aside>

          <div className="auth-card">
            <div className="auth-card__header">
              <h1>{fpCopy.heading}</h1>
              <p>
                {step === 1 && fpCopy.step1Sub}
                {step === 2 && fpCopy.step2Sub(email)}
                {step === 3 && fpCopy.step3Sub}
                {step === 4 && fpCopy.step4Sub}
              </p>
            </div>

            {errorMsg && (
              <div className="auth-alert auth-alert--error" role="alert">
                <AlertCircle size={17} aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
            )}

            {successMsg && (
              <div className="auth-alert auth-alert--success" role="status">
                <CheckCircle2 size={17} aria-hidden="true" />
                <span>
                  {successMsg}
                  {demoOtpHint ? ` Demo OTP: ${demoOtpHint}` : ''}
                </span>
              </div>
            )}

            {step === 1 && (
              <form className="auth-form" onSubmit={handleRequestOtp} noValidate>
                <div className="auth-field">
                  <label htmlFor="fp-email">{fpCopy.emailLabel}</label>
                  <div className="auth-input-wrap auth-input-wrap--leading">
                    <span className="auth-input-icon" aria-hidden="true">
                      <Mail size={15} />
                    </span>
                    <input
                      id="fp-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                    />
                  </div>
                </div>
                <Button type="submit" variant="gold" fullWidth loading={loading} icon={ArrowRight}>
                  {loading ? fpCopy.sendingOtp : fpCopy.sendOtp}
                </Button>
              </form>
            )}

            {step === 2 && (
              <form className="auth-form" onSubmit={handleVerifyOtp} noValidate>
                <div className="auth-field">
                  <label htmlFor="fp-otp">{fpCopy.otpLabel}</label>
                  <input
                    id="fp-otp"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="000000"
                  />
                </div>
                <Button type="submit" variant="gold" fullWidth loading={loading} icon={ArrowRight}>
                  {loading ? fpCopy.verifyingOtp : fpCopy.verifyOtp}
                </Button>
                <div className="auth-otp-meta">
                  <button
                    type="button"
                    className="auth-otp-resend-btn"
                    disabled={cooldown > 0 || loading}
                    onClick={handleRequestOtp}
                  >
                    {cooldown > 0 ? fpCopy.resendIn(cooldown) : fpCopy.resendOtp}
                  </button>
                  <button
                    type="button"
                    className="auth-muted-action"
                    onClick={() => setStep(1)}
                  >
                    {fpCopy.changeEmail}
                  </button>
                </div>
              </form>
            )}

            {step === 3 && (
              <form className="auth-form" onSubmit={handleResetPassword} noValidate>
                <div className="auth-field">
                  <label htmlFor="fp-new-password">{fpCopy.newPassLabel}</label>
                  <div className="auth-input-wrap auth-input-wrap--leading auth-input-wrap--trailing">
                    <span className="auth-input-icon" aria-hidden="true">
                      <Lock size={15} />
                    </span>
                    <input
                      id="fp-new-password"
                      type={showNew ? 'text' : 'password'}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="8+ chars, uppercase, lowercase, number"
                    />
                    <button
                      type="button"
                      className="auth-eye-btn"
                      onClick={() => setShowNew((prev) => !prev)}
                      aria-label={showNew ? 'Hide password' : 'Show password'}
                    >
                      {showNew ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                </div>

                <div className="auth-field">
                  <label htmlFor="fp-confirm-password">{fpCopy.confirmPassLabel}</label>
                  <div className="auth-input-wrap auth-input-wrap--leading">
                    <span className="auth-input-icon" aria-hidden="true">
                      <Lock size={15} />
                    </span>
                    <input
                      id="fp-confirm-password"
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter your new password"
                    />
                  </div>
                </div>

                <Button type="submit" variant="gold" fullWidth loading={loading} icon={ArrowRight}>
                  {loading ? fpCopy.updatingPass : fpCopy.updatePass}
                </Button>
              </form>
            )}

            {step === 4 && (
              <div className="auth-success-box">
                <div className="auth-success-box__head">
                  <CheckCircle2 size={24} />
                  <h2>{fpCopy.doneTitle}</h2>
                </div>
                <p>{fpCopy.doneBody}</p>
                <div className="auth-success-box__actions">
                  <Button to="/login" variant="gold" icon={ArrowRight}>
                    {fpCopy.goToLogin}
                  </Button>
                </div>
              </div>
            )}

            <div className="auth-card__footer-row">
              <Link
                to="/login"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  color: 'var(--text-heading)',
                }}
              >
                <ArrowLeft size={14} aria-hidden="true" />
                <span>{fpCopy.backToLogin}</span>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
