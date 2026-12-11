import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  MailCheck,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import Button from '../../components/ui/Button';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import {
  completeGuardianActivationApi,
  inspectGuardianActivationTokenApi,
  sendGuardianActivationOtpApi,
} from '../../services/guardianApplicationService';
import './AuthPages.css';

export default function ActivateGuardianAccountPage() {
  const { token: paramToken } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const token = useMemo(
    () => (paramToken || searchParams.get('token') || '').trim(),
    [paramToken, searchParams]
  );

  useDocumentTitle(
    'Activate Guardian Account — GetMeMarried',
    'Verify your approved Guardian email via OTP and set your password to activate your GetMeMarried Guardian Panel access.'
  );

  const [checking, setChecking] = useState(true);
  const [tokenError, setTokenError] = useState('');
  const [appInfo, setAppInfo] = useState(null);

  const [otpSentInfo, setOtpSentInfo] = useState(null);
  const [sendingOtp, setSendingOtp] = useState(false);
  const [cooldownSeconds, setCooldownSeconds] = useState(0);

  const [otp, setOtp] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [activatedResult, setActivatedResult] = useState(null);

  useEffect(() => {
    if (!token) {
      setChecking(false);
      setTokenError('Missing activation token. Please open the link from your approval email.');
      return;
    }

    let active = true;
    (async () => {
      setChecking(true);
      setTokenError('');
      try {
        const data = await inspectGuardianActivationTokenApi(token);
        if (active) setAppInfo(data);
      } catch (err) {
        if (active) {
          setTokenError(
            err?.message || 'This activation link is invalid, expired, or has already been used.'
          );
        }
      } finally {
        if (active) setChecking(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [token]);

  useEffect(() => {
    if (cooldownSeconds <= 0) return;
    const timer = setInterval(() => {
      setCooldownSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldownSeconds]);

  const handleSendOtp = async () => {
    setFormError('');
    setSendingOtp(true);
    try {
      const data = await sendGuardianActivationOtpApi(token);
      setOtpSentInfo(data);
      setCooldownSeconds(data?.resendCooldownSeconds || 60);
    } catch (err) {
      setFormError(err?.message || 'Unable to send verification OTP right now.');
    } finally {
      setSendingOtp(false);
    }
  };

  const validateActivationForm = () => {
    if (!/^\d{6}$/.test(otp.trim())) {
      return 'Please enter the 6-digit email verification OTP.';
    }
    if (!password || password.length < 8) {
      return 'Password must be at least 8 characters long.';
    }
    if (!/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password)) {
      return 'Password must include uppercase, lowercase, and numeric characters.';
    }
    if (password !== confirmPassword) {
      return 'Passwords do not match.';
    }
    return '';
  };

  const handleCompleteActivation = async (e) => {
    e.preventDefault();
    const validationMsg = validateActivationForm();
    if (validationMsg) {
      setFormError(validationMsg);
      return;
    }

    setFormError('');
    setSubmitting(true);
    try {
      const data = await completeGuardianActivationApi(token, {
        otp: otp.trim(),
        password,
        confirmPassword,
      });
      setActivatedResult(data);
    } catch (err) {
      setFormError(err?.message || 'Unable to complete Guardian account activation.');
    } finally {
      setSubmitting(false);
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
          transition={{ duration: 0.45 }}
        >
          <aside className="auth-aside">
            <img
              src="/assets/images/hero-wedding-poster.jpg"
              alt=""
              className="auth-aside__bg"
            />
            <div className="auth-aside__scrim" aria-hidden="true" />
            <div className="auth-aside__content">
              <span className="auth-aside__eyebrow">Approved Guardian Onboarding</span>
              <h2 className="auth-aside__title">Verify Your Email &amp; Activate Guardian Access</h2>
              <p className="auth-aside__text">
                Your application has been approved by our Super Admin team. Complete email OTP
                verification and set your private password to access the Guardian Panel.
              </p>
              <ul className="auth-aside__list">
                <li>
                  <MailCheck size={17} aria-hidden="true" />
                  <span>6-digit OTP email ownership verification</span>
                </li>
                <li>
                  <ShieldCheck size={17} aria-hidden="true" />
                  <span>Single-use cryptographic activation link</span>
                </li>
                <li>
                  <UserCheck size={17} aria-hidden="true" />
                  <span>Verified GUARDIAN access ready for couple assignments</span>
                </li>
              </ul>
            </div>
          </aside>

          <div className="auth-panel">
            <div className="auth-panel__header">
              <h1>Guardian Account Activation</h1>
              <p>Verify your email OTP and establish your account password.</p>
            </div>

            {checking ? (
              <div className="auth-alert" role="status">
                <span>Verifying your approval activation link...</span>
              </div>
            ) : tokenError ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="auth-alert auth-alert--error" role="alert">
                  <AlertCircle size={18} aria-hidden="true" />
                  <span>{tokenError}</span>
                </div>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  If you already activated your account, sign in on the Login page. Otherwise,
                  contact Super Admin support.
                </p>
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <Button to="/login" variant="primary" size="md" icon={ArrowRight}>
                    Go to Login
                  </Button>
                  <Button to="/join-guardian-team" variant="outline" size="md">
                    Guardian Recruitment
                  </Button>
                </div>
              </div>
            ) : activatedResult ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div
                  className="auth-alert"
                  style={{
                    backgroundColor: '#EDF7F0',
                    borderColor: '#9ED2B2',
                    color: '#1A5632',
                  }}
                  role="status"
                >
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>
                    Guardian account activated! Staff Code:{' '}
                    <strong>{activatedResult.user?.staffCode}</strong>. You are now eligible to
                    sign in and receive couple assignments.
                  </span>
                </div>
                <Button
                  variant="gold"
                  size="lg"
                  icon={ArrowRight}
                  onClick={() =>
                    navigate('/login', {
                      state: { prefillEmail: activatedResult.user?.email || appInfo?.email },
                    })
                  }
                >
                  Proceed to Common Login
                </Button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div
                  style={{
                    padding: '0.95rem 1.05rem',
                    borderRadius: '10px',
                    backgroundColor: '#FAF6EE',
                    border: '1px solid #E5D4B3',
                    fontSize: '0.88rem',
                    lineHeight: 1.55,
                  }}
                >
                  <div>
                    <strong>Applicant:</strong> {appInfo?.applicantName} (
                    {appInfo?.applicationReferenceId})
                  </div>
                  <div>
                    <strong>Approved Email:</strong> {appInfo?.email}
                  </div>
                  <div>
                    <strong>City &amp; Qualification:</strong> {appInfo?.location} •{' '}
                    {appInfo?.qualification}
                  </div>
                </div>

                {formError && (
                  <div className="auth-alert auth-alert--error" role="alert">
                    <AlertCircle size={18} aria-hidden="true" />
                    <span>{formError}</span>
                  </div>
                )}

                {otpSentInfo && (
                  <div
                    className="auth-alert"
                    style={{
                      backgroundColor: '#EDF7F0',
                      borderColor: '#9ED2B2',
                      color: '#1A5632',
                    }}
                    role="status"
                  >
                    <MailCheck size={18} aria-hidden="true" />
                    <span>
                      6-digit verification OTP sent to <strong>{otpSentInfo.maskedEmail}</strong>.
                    </span>
                  </div>
                )}

                <Button
                  type="button"
                  variant={otpSentInfo ? 'outline' : 'gold'}
                  size="md"
                  loading={sendingOtp}
                  disabled={cooldownSeconds > 0}
                  onClick={handleSendOtp}
                >
                  {cooldownSeconds > 0
                    ? `Resend Email OTP (${cooldownSeconds}s)`
                    : otpSentInfo
                      ? 'Resend Email Verification OTP'
                      : 'Send Email Verification OTP'}
                </Button>

                <form onSubmit={handleCompleteActivation} className="auth-form" noValidate>
                  <div className="auth-field">
                    <label htmlFor="grd-act-otp">Email Verification OTP (6 digits) *</label>
                    <input
                      id="grd-act-otp"
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      placeholder="Enter 6-digit OTP"
                    />
                  </div>

                  <div className="auth-field">
                    <label htmlFor="grd-act-pass">Create Guardian Password *</label>
                    <div className="auth-input-wrap">
                      <Lock size={17} className="auth-input-icon" aria-hidden="true" />
                      <input
                        id="grd-act-pass"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Min 8 chars, upper, lower & number"
                      />
                      <button
                        type="button"
                        className="auth-input-toggle"
                        onClick={() => setShowPassword((v) => !v)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                      </button>
                    </div>
                  </div>

                  <div className="auth-field">
                    <label htmlFor="grd-act-confirm">Confirm Password *</label>
                    <div className="auth-input-wrap">
                      <Lock size={17} className="auth-input-icon" aria-hidden="true" />
                      <input
                        id="grd-act-confirm"
                        type={showConfirm ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Re-enter your password"
                      />
                      <button
                        type="button"
                        className="auth-input-toggle"
                        onClick={() => setShowConfirm((v) => !v)}
                        aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
                      >
                        {showConfirm ? <EyeOff size={17} /> : <Eye size={17} />}
                      </button>
                    </div>
                  </div>

                  <Button type="submit" variant="primary" size="lg" loading={submitting}>
                    Verify OTP &amp; Activate Guardian Account
                  </Button>
                </form>

                <p style={{ fontSize: '0.82rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                  Need help? <Link to="/contact">Contact Support</Link>
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
