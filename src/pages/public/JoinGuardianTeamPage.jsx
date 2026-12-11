import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  GitMerge,
  HeartHandshake,
  Send,
  ShieldCheck,
  Upload,
  UserCheck,
} from 'lucide-react';
import { useSearchParams, Link } from 'react-router-dom';
import Button from '../../components/ui/Button';
import SectionHeader from '../../components/ui/SectionHeader';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import {
  getMoreInfoApplicationApi,
  respondMoreInfoApplicationApi,
  submitGuardianApplicationApi,
} from '../../services/guardianApplicationService';
import './ContactPage.css';

const INITIAL_FORM = {
  applicantName: '',
  email: '',
  phone: '',
  location: '',
  qualification: '',
  experience: '',
  languages: 'English, Hindi',
  religion: '',
  counsellingExperience: '',
  motivation: '',
};

const VALID_RESUME_TYPES = new Set([
  'application/pdf',
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
]);

const GUARDIAN_PILLARS = [
  {
    step: '01',
    icon: ShieldCheck,
    tag: 'Identity & Neutrality',
    title: 'Who Is a Guardian?',
    summary:
      'A GetMeMarried Guardian is an independent, Super Admin-vetted marriage advisor — not a family member or friend of either partner.',
    points: [
      'Professionally screened, background-reviewed, and email OTP activated staff member',
      'Acts as a neutral, confidential relationship mentor once both partners commit seriously',
      'Represents trust and accountability rather than taking over personal family decisions',
    ],
  },
  {
    step: '02',
    icon: GitMerge,
    tag: 'Allocation Workflow',
    title: 'Who Assigns a Guardian?',
    summary:
      'Guardians are never self-selected or hired informally. GetMeMarried automatically assigns an eligible Guardian under Super Admin governance.',
    points: [
      'Triggered automatically only after both Daters mutually accept GetMe Engage',
      'Matched using location proximity, cultural/religious context, language, and availability',
      'Re-routed seamlessly to another vetted Guardian if the invited advisor declines',
    ],
  },
  {
    step: '03',
    icon: HeartHandshake,
    tag: 'Why It Matters',
    title: 'Why Is Guardian Guidance Important?',
    summary:
      'Ordinary dating apps stop at chat. Serious marriage journeys need structured alignment before families, finances, and futures intertwine.',
    points: [
      'Helps couples surface real expectations around family, city, lifestyle, and timelines early',
      'Reduces misunderstandings and unverified intentions through unbiased, mature dialogue',
      'Protects emotional wellbeing with clear accountability and escalation safeguards',
    ],
  },
  {
    step: '04',
    icon: ClipboardCheck,
    tag: 'Core Responsibilities',
    title: 'What Does a Guardian Do?',
    summary:
      'From initial welcome outreach to formal readiness verification, every Guardian manages a clear milestone-based workflow.',
    points: [
      'Accept couple assignments, initiate guided contact, and confirm mutual marriage intent',
      'Conduct alignment counselling sessions and maintain private follow-up notes & timelines',
      'Submit structured Progress Reports to the Verification Team and escalate concerns if needed',
    ],
  },
];

const GUARDIAN_WORKFLOW_STEPS = [
  'Mutual GetMe Engage',
  'Platform Guardian Dispatch',
  'Guardian Counselling',
  'Progress Report',
  'Verification Approval',
];

export default function JoinGuardianTeamPage() {
  const [searchParams] = useSearchParams();
  const refParam = searchParams.get('ref') || '';
  const emailParam = searchParams.get('email') || '';

  useDocumentTitle(
    'Join Our Guardian Team — GetMeMarried',
    'Apply to serve as an ethical, platform-vetted GetMeMarried Guardian advisor guiding serious couples toward marriage.'
  );

  const [values, setValues] = useState(INITIAL_FORM);
  const [resumeFile, setResumeFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedApp, setSubmittedApp] = useState(null);

  // Additional Information mode when arriving from Admin "Need More Info" email
  const [moreInfoState, setMoreInfoState] = useState({
    loading: false,
    loaded: false,
    error: '',
    data: null,
    responseText: '',
    submitted: false,
  });

  useEffect(() => {
    if (!refParam || !emailParam) return;
    let active = true;
    (async () => {
      setMoreInfoState((prev) => ({ ...prev, loading: true, error: '' }));
      try {
        const data = await getMoreInfoApplicationApi(refParam, emailParam);
        if (active) {
          setMoreInfoState((prev) => ({
            ...prev,
            loading: false,
            loaded: true,
            data,
          }));
        }
      } catch (err) {
        if (active) {
          setMoreInfoState((prev) => ({
            ...prev,
            loading: false,
            loaded: true,
            error: err?.message || 'Unable to load application info request.',
          }));
        }
      }
    })();
    return () => {
      active = false;
    };
  }, [refParam, emailParam]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitError) setSubmitError('');
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0] || null;
    if (!file) {
      setResumeFile(null);
      return;
    }
    if (!VALID_RESUME_TYPES.has(file.type)) {
      setErrors((prev) => ({
        ...prev,
        resume: 'Only PDF, JPG, PNG, or WEBP files are accepted.',
      }));
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        resume: 'Resume / certificate file must be smaller than 5 MB.',
      }));
      return;
    }
    setErrors((prev) => ({ ...prev, resume: '' }));
    setResumeFile(file);
  };

  const validateForm = () => {
    const nextErrors = {};
    if (values.applicantName.trim().length < 2) {
      nextErrors.applicantName = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const phoneDigits = values.phone.replace(/[\s\-().+]/g, '');
    if (!/^\d{8,15}$/.test(phoneDigits)) {
      nextErrors.phone = 'Please enter a valid mobile number (8 to 15 digits).';
    }
    if (values.location.trim().length < 2) {
      nextErrors.location = 'Location / City is required.';
    }
    if (values.qualification.trim().length < 2) {
      nextErrors.qualification = 'Please enter your educational or professional qualification.';
    }
    if (values.experience.trim().length < 1) {
      nextErrors.experience = 'Please specify your years or background of professional experience.';
    }
    const langs = values.languages
      .split(/[,;\n]/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (langs.length === 0) {
      nextErrors.languages = 'Please specify at least one language known.';
    }
    if (values.counsellingExperience.trim().length < 5) {
      nextErrors.counsellingExperience =
        'Please describe your counselling or relationship guidance experience (min 5 characters).';
    }
    if (values.motivation.trim().length < 10) {
      nextErrors.motivation =
        'Please share why you would like to serve as a Guardian (min 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setSubmitError('');
    try {
      const formData = new FormData();
      formData.append('applicantName', values.applicantName.trim());
      formData.append('email', values.email.trim().toLowerCase());
      formData.append('phone', values.phone.trim());
      formData.append('location', values.location.trim());
      formData.append('qualification', values.qualification.trim());
      formData.append('experience', values.experience.trim());
      formData.append('languages', values.languages.trim());
      formData.append('religion', values.religion.trim());
      formData.append('counsellingExperience', values.counsellingExperience.trim());
      formData.append('motivation', values.motivation.trim());
      if (resumeFile) {
        formData.append('resume', resumeFile);
      }

      const data = await submitGuardianApplicationApi(formData);
      setSubmittedApp(data?.application || { applicationReferenceId: 'SUBMITTED', status: 'PENDING' });
      setValues(INITIAL_FORM);
      setResumeFile(null);
      setErrors({});
    } catch (err) {
      setSubmitError(
        err?.message || 'Unable to submit your Guardian application right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleMoreInfoSubmit = async (e) => {
    e.preventDefault();
    if (moreInfoState.responseText.trim().length < 5) {
      setMoreInfoState((prev) => ({
        ...prev,
        error: 'Please enter at least 5 characters explaining your updated details.',
      }));
      return;
    }

    setSubmitting(true);
    setMoreInfoState((prev) => ({ ...prev, error: '' }));
    try {
      const formData = new FormData();
      formData.append('email', emailParam.trim().toLowerCase());
      formData.append('applicantResponse', moreInfoState.responseText.trim());
      if (resumeFile) {
        formData.append('resume', resumeFile);
      }
      await respondMoreInfoApplicationApi(refParam, formData);
      setMoreInfoState((prev) => ({ ...prev, submitted: true }));
    } catch (err) {
      setMoreInfoState((prev) => ({
        ...prev,
        error: err?.message || 'Unable to submit your response. Please try again.',
      }));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="contact-page">
      <section className="page-hero">
        <div className="container">
          <motion.div
            className="page-hero__inner"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <span className="eyebrow">Platform Staff Recruitment</span>
            <h1 className="page-hero__title">Join Our Guardian Team</h1>
            <p className="page-hero__subtitle">
              Serve as an independent, Super Admin-vetted Marriage &amp; Family Guardian supporting
              serious GetMeMarried couples through clarity, dignity, and structured alignment.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section section-white guardian-guide-section" aria-label="About the Guardian Role">
        <div className="container">
          <SectionHeader
            eyebrow="The Guardian Framework"
            title="Understanding the Guardian Role"
            subtitle="Explore who serves as a GetMeMarried Guardian, how couples are assigned, why structured guidance matters, and the everyday responsibilities of every advisor."
          />

          <div className="guardian-pillars-grid">
            {GUARDIAN_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.article
                  key={pillar.step}
                  className="guardian-pillar-card"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -6, transition: { type: 'spring', stiffness: 280, damping: 20 } }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.48, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="guardian-pillar-card__head">
                    <motion.div
                      className="guardian-pillar-card__icon"
                      aria-hidden="true"
                      whileHover={{ rotate: 4, scale: 1.06 }}
                      transition={{ duration: 0.25 }}
                    >
                      <Icon size={21} strokeWidth={1.8} />
                    </motion.div>
                    <div className="guardian-pillar-card__meta">
                      <span className="guardian-pillar-card__tag">{pillar.tag}</span>
                      <span className="guardian-pillar-card__num">{pillar.step}</span>
                    </div>
                  </div>

                  <h3 className="guardian-pillar-card__title">{pillar.title}</h3>
                  <p className="guardian-pillar-card__summary">{pillar.summary}</p>

                  <ul className="guardian-pillar-card__list">
                    {pillar.points.map((pt) => (
                      <li key={pt}>
                        <CheckCircle2 size={15} aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </div>

          <motion.div
            className="guardian-flow-ribbon"
            aria-label="Guardian operational flow"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="guardian-flow-ribbon__label">Guardian Lifecycle Flow</span>
            <div className="guardian-flow-ribbon__steps">
              {GUARDIAN_WORKFLOW_STEPS.map((label, idx) => (
                <motion.div
                  key={label}
                  className="guardian-flow-ribbon__item"
                  initial={{ opacity: 0, scale: 0.94 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                >
                  <motion.span
                    className="guardian-flow-ribbon__pill"
                    whileHover={{ y: -2, scale: 1.03 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                  >
                    <strong>0{idx + 1}</strong>
                    {label}
                  </motion.span>
                  {idx < GUARDIAN_WORKFLOW_STEPS.length - 1 && (
                    <ArrowRight size={14} className="guardian-flow-ribbon__arrow" aria-hidden="true" />
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section section-ivory guardian-application-section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <h2>Who Serves as a Guardian?</h2>
              <p className="contact-info__lead">
                Guardians on GetMeMarried are appointed platform advisors — not personal family
                relatives. Every Guardian undergoes Super Admin review, email verification, and ethical
                conduct onboarding before guiding engaged couples.
              </p>

              <div className="contact-info__cards">
                <motion.div
                  className="contact-detail-card"
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  whileHover={{ y: -3, transition: { duration: 0.2 } }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: 0.04 }}
                >
                  <ShieldCheck size={22} aria-hidden="true" />
                  <div>
                    <h3>1. Submit Application</h3>
                    <p>
                      Complete the application with your counselling background, qualification, city,
                      and languages known.
                    </p>
                  </div>
                </motion.div>
                <motion.div
                  className="contact-detail-card"
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  whileHover={{ y: -3, transition: { duration: 0.2 } }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: 0.12 }}
                >
                  <UserCheck size={22} aria-hidden="true" />
                  <div>
                    <h3>2. Super Admin Review</h3>
                    <p>
                      Our Governance Team reviews every candidate carefully and either approves,
                      requests clarification, or shares feedback via email.
                    </p>
                  </div>
                </motion.div>
                <motion.div
                  className="contact-detail-card"
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  whileHover={{ y: -3, transition: { duration: 0.2 } }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: 0.2 }}
                >
                  <HeartHandshake size={22} aria-hidden="true" />
                  <div>
                    <h3>3. Email OTP &amp; Account Activation</h3>
                    <p>
                      Approved applicants receive a single-use email activation link to verify their
                      email via OTP and set a secure Guardian Panel password.
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>

            <motion.div
              className="contact-form-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              {refParam && emailParam ? (
                <div>
                  <div className="contact-form__header">
                    <h2>Submit Requested Information</h2>
                    <p>
                      Application Reference: <strong>{refParam}</strong>
                    </p>
                  </div>

                  {moreInfoState.loading ? (
                    <p>Loading your application review notes...</p>
                  ) : moreInfoState.submitted ? (
                    <div className="contact-success" role="status">
                      <CheckCircle2 size={42} />
                      <h3>Additional Information Submitted</h3>
                      <p>
                        Thank you. Your updated information has been recorded and your application has
                        been returned to our Super Admin team for review.
                      </p>
                      <Button to="/" variant="outline" size="md">
                        Return to Home
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleMoreInfoSubmit} className="contact-form" noValidate>
                      {moreInfoState.error && (
                        <div className="auth-alert auth-alert--error" role="alert">
                          <AlertCircle size={18} />
                          <span>{moreInfoState.error}</span>
                        </div>
                      )}

                      {moreInfoState.data?.adminRemarks && (
                        <div
                          style={{
                            padding: '0.9rem 1rem',
                            borderRadius: '10px',
                            backgroundColor: '#FAF6EE',
                            border: '1px solid #E5D4B3',
                            fontSize: '0.9rem',
                          }}
                        >
                          <strong>Admin Reviewer Note:</strong> {moreInfoState.data.adminRemarks}
                        </div>
                      )}

                      <div className="form-field">
                        <label htmlFor="more-info-text">Additional Details / Clarification *</label>
                        <textarea
                          id="more-info-text"
                          rows={5}
                          value={moreInfoState.responseText}
                          disabled={moreInfoState.data && !moreInfoState.data.canRespond}
                          onChange={(e) =>
                            setMoreInfoState((prev) => ({
                              ...prev,
                              responseText: e.target.value,
                              error: '',
                            }))
                          }
                          placeholder="Share the requested credentials, experience details, or clarifications..."
                        />
                      </div>

                      <div className="form-field">
                        <label htmlFor="more-info-resume">
                          Updated Resume or Certificate (Optional, PDF/JPG/PNG, max 5 MB)
                        </label>
                        <input
                          id="more-info-resume"
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png,.webp"
                          onChange={handleFileChange}
                        />
                        {errors.resume && <span className="form-error">{errors.resume}</span>}
                      </div>

                      <Button
                        type="submit"
                        variant="black"
                        size="lg"
                        icon={Send}
                        loading={submitting}
                        disabled={moreInfoState.data && !moreInfoState.data.canRespond}
                      >
                        Submit Additional Details
                      </Button>
                    </form>
                  )}
                </div>
              ) : submittedApp ? (
                <div className="contact-success" role="status">
                  <CheckCircle2 size={46} />
                  <h3>Application Received ({submittedApp.applicationReferenceId})</h3>
                  <p>
                    Thank you for applying to join our Guardian Team. Our Admin team will review your
                    application and update you by email.
                  </p>
                  <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                    <Button variant="primary" size="md" to="/">
                      Back to Website
                    </Button>
                    <Button
                      variant="outline"
                      size="md"
                      onClick={() => setSubmittedApp(null)}
                    >
                      Submit Another Application
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="contact-form__header">
                    <h2>Guardian Application Form</h2>
                    <p>
                      All applications remain Pending until reviewed by a Super Admin. Already
                      approved? Open your approval email link or <Link to="/login">Sign In</Link>.
                    </p>
                  </div>

                  {submitError && (
                    <div
                      className="auth-alert auth-alert--error"
                      role="alert"
                      style={{ marginBottom: '1rem' }}
                    >
                      <AlertCircle size={18} aria-hidden="true" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="contact-form" noValidate>
                    <div className="form-row-2">
                      <div className="form-field">
                        <label htmlFor="grd-app-name">Full Name *</label>
                        <input
                          id="grd-app-name"
                          name="applicantName"
                          type="text"
                          value={values.applicantName}
                          onChange={handleChange}
                          placeholder="e.g., Dr. Kavita Deshmukh"
                          aria-invalid={Boolean(errors.applicantName)}
                        />
                        {errors.applicantName && (
                          <span className="form-error">{errors.applicantName}</span>
                        )}
                      </div>

                      <div className="form-field">
                        <label htmlFor="grd-app-email">Email Address *</label>
                        <input
                          id="grd-app-email"
                          name="email"
                          type="email"
                          value={values.email}
                          onChange={handleChange}
                          placeholder="kavita.advisor@example.com"
                          aria-invalid={Boolean(errors.email)}
                        />
                        {errors.email && <span className="form-error">{errors.email}</span>}
                      </div>
                    </div>

                    <div className="form-row-2">
                      <div className="form-field">
                        <label htmlFor="grd-app-phone">Mobile Number *</label>
                        <input
                          id="grd-app-phone"
                          name="phone"
                          type="tel"
                          value={values.phone}
                          onChange={handleChange}
                          placeholder="+91 98200 11223"
                          aria-invalid={Boolean(errors.phone)}
                        />
                        {errors.phone && <span className="form-error">{errors.phone}</span>}
                      </div>

                      <div className="form-field">
                        <label htmlFor="grd-app-location">Location / City *</label>
                        <input
                          id="grd-app-location"
                          name="location"
                          type="text"
                          value={values.location}
                          onChange={handleChange}
                          placeholder="e.g., Mumbai, Maharashtra"
                          aria-invalid={Boolean(errors.location)}
                        />
                        {errors.location && <span className="form-error">{errors.location}</span>}
                      </div>
                    </div>

                    <div className="form-row-2">
                      <div className="form-field">
                        <label htmlFor="grd-app-qualification">Qualification *</label>
                        <input
                          id="grd-app-qualification"
                          name="qualification"
                          type="text"
                          value={values.qualification}
                          onChange={handleChange}
                          placeholder="e.g., M.A. Counselling Psychology"
                          aria-invalid={Boolean(errors.qualification)}
                        />
                        {errors.qualification && (
                          <span className="form-error">{errors.qualification}</span>
                        )}
                      </div>

                      <div className="form-field">
                        <label htmlFor="grd-app-experience">Professional Experience *</label>
                        <input
                          id="grd-app-experience"
                          name="experience"
                          type="text"
                          value={values.experience}
                          onChange={handleChange}
                          placeholder="e.g., 8 Years in Family & Marital Counselling"
                          aria-invalid={Boolean(errors.experience)}
                        />
                        {errors.experience && (
                          <span className="form-error">{errors.experience}</span>
                        )}
                      </div>
                    </div>

                    <div className="form-row-2">
                      <div className="form-field">
                        <label htmlFor="grd-app-languages">Languages Known *</label>
                        <input
                          id="grd-app-languages"
                          name="languages"
                          type="text"
                          value={values.languages}
                          onChange={handleChange}
                          placeholder="e.g., English, Hindi, Marathi"
                          aria-invalid={Boolean(errors.languages)}
                        />
                        {errors.languages && <span className="form-error">{errors.languages}</span>}
                      </div>

                      <div className="form-field">
                        <label htmlFor="grd-app-religion">
                          Community / Cultural Familiarity (Optional)
                        </label>
                        <input
                          id="grd-app-religion"
                          name="religion"
                          type="text"
                          value={values.religion}
                          onChange={handleChange}
                          placeholder="e.g., Interfaith / Hindu / Muslim / Christian"
                        />
                      </div>
                    </div>

                    <div className="form-field">
                      <label htmlFor="grd-app-counselling">
                        Counselling / Relationship Guidance Experience *
                      </label>
                      <textarea
                        id="grd-app-counselling"
                        name="counsellingExperience"
                        rows={3}
                        value={values.counsellingExperience}
                        onChange={handleChange}
                        placeholder="Describe your hands-on experience guiding couples, mediating family expectations, or conducting pre-marital alignment sessions..."
                        aria-invalid={Boolean(errors.counsellingExperience)}
                      />
                      {errors.counsellingExperience && (
                        <span className="form-error">{errors.counsellingExperience}</span>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="grd-app-motivation">
                        Why You Want to Become a Guardian *
                      </label>
                      <textarea
                        id="grd-app-motivation"
                        name="motivation"
                        rows={3}
                        value={values.motivation}
                        onChange={handleChange}
                        placeholder="Share your values, approach to confidentiality, and why you want to support committed couples on GetMeMarried..."
                        aria-invalid={Boolean(errors.motivation)}
                      />
                      {errors.motivation && <span className="form-error">{errors.motivation}</span>}
                    </div>

                    <div className="form-field">
                      <label htmlFor="grd-app-resume">
                        Resume / Certificate Upload (Optional — PDF, JPG, PNG, WEBP up to 5 MB)
                      </label>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                        <label
                          htmlFor="grd-app-resume"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.45rem',
                            padding: '0.55rem 0.9rem',
                            borderRadius: '8px',
                            border: '1px dashed var(--color-border-gold)',
                            cursor: 'pointer',
                            fontSize: '0.85rem',
                            fontWeight: 500,
                          }}
                        >
                          <Upload size={16} aria-hidden="true" />
                          <span>{resumeFile ? 'Change File' : 'Upload Resume / Certificate'}</span>
                        </label>
                        <input
                          id="grd-app-resume"
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png,.webp"
                          onChange={handleFileChange}
                          style={{ display: 'none' }}
                        />
                        {resumeFile && (
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.35rem',
                              fontSize: '0.83rem',
                              color: 'var(--color-text-secondary)',
                            }}
                          >
                            <FileText size={15} />
                            {resumeFile.name}
                          </span>
                        )}
                      </div>
                      {errors.resume && <span className="form-error">{errors.resume}</span>}
                    </div>

                    <Button
                      type="submit"
                      variant="black"
                      size="lg"
                      icon={Send}
                      loading={submitting}
                    >
                      Submit Guardian Application
                    </Button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
