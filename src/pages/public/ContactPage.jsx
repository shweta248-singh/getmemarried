import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, CheckCircle2, Send } from 'lucide-react';
import Button from '../../components/ui/Button';
import { validateContactForm } from '../../utils/validation';
import { mockSubmitContact } from '../../services/mockAuthService';
import { useLanguage } from '../../context/LanguageContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './ContactPage.css';

const INITIAL_VALUES = {
  name: '',
  email: '',
  phone: '',
  topic: '',
  message: '',
};

const CONTACT_ICONS = [Mail, Phone, MapPin, Clock];

export default function ContactPage() {
  const { t } = useLanguage();

  useDocumentTitle(
    `${t.contact.eyebrow} — GetMeMarried`,
    t.contact.subtitle
  );

  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateContactForm(values, t.validation);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const res = await mockSubmitContact(values);
      setSubmissionResult(res);
      setValues(INITIAL_VALUES);
      setErrors({});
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
            transition={{ duration: 0.6 }}
          >
            <span className="eyebrow">{t.contact.eyebrow}</span>
            <h1 className="page-hero__title">{t.contact.title}</h1>
            <p className="page-hero__subtitle">{t.contact.subtitle}</p>
          </motion.div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <h2>{t.contact.directTitle}</h2>
              <p className="contact-info__lead">{t.contact.directLead}</p>

              <div className="contact-info__cards">
                {t.contact.cards.map((card, idx) => {
                  const Icon = CONTACT_ICONS[idx] || Mail;
                  return (
                    <motion.div
                      key={card.title}
                      className="contact-detail-card"
                      initial={{ opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      whileHover={{ y: -4, transition: { type: 'spring', stiffness: 280, damping: 20 } }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.45, delay: idx * 0.06 }}
                    >
                      <Icon size={20} aria-hidden="true" />
                      <div>
                        <h3>{card.title}</h3>
                        <p>{card.value}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <motion.div
              className="contact-form-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              {submissionResult ? (
                <div className="contact-success" role="status">
                  <CheckCircle2 size={42} className="contact-success__icon" />
                  <h3>{t.contact.successTitle}</h3>
                  <p>
                    {t.contact.successBody} <strong>{submissionResult.name}</strong>.{' '}
                    {t.contact.successRecorded} <code>{submissionResult.referenceId}</code>.
                  </p>
                  <p className="contact-success__note">{t.contact.successNote}</p>
                  <Button
                    variant="outline"
                    onClick={() => setSubmissionResult(null)}
                  >
                    {t.contact.sendAnother}
                  </Button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                  <div className="contact-form__header">
                    <h2>{t.contact.formTitle}</h2>
                    <p>{t.contact.formSubtitle}</p>
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-name">{t.contact.nameLabel}</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={values.name}
                      onChange={handleChange}
                      placeholder={t.contact.namePlaceholder}
                      aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name && <span className="form-error">{errors.name}</span>}
                  </div>

                  <div className="form-row-2">
                    <div className="form-field">
                      <label htmlFor="contact-email">{t.contact.emailLabel}</label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={values.email}
                        onChange={handleChange}
                        placeholder={t.contact.emailPlaceholder}
                        aria-invalid={Boolean(errors.email)}
                      />
                      {errors.email && <span className="form-error">{errors.email}</span>}
                    </div>

                    <div className="form-field">
                      <label htmlFor="contact-phone">{t.contact.phoneLabel}</label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        value={values.phone}
                        onChange={handleChange}
                        placeholder={t.contact.phonePlaceholder}
                      />
                    </div>
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-topic">{t.contact.topicLabel}</label>
                    <select
                      id="contact-topic"
                      name="topic"
                      value={values.topic}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.topic)}
                    >
                      <option value="">{t.contact.topicPlaceholder}</option>
                      <option value="membership">{t.contact.topics.membership}</option>
                      <option value="guardian">{t.contact.topics.guardian}</option>
                      <option value="verification">{t.contact.topics.verification}</option>
                      <option value="privacy">{t.contact.topics.privacy}</option>
                      <option value="general">{t.contact.topics.general}</option>
                    </select>
                    {errors.topic && <span className="form-error">{errors.topic}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-message">{t.contact.messageLabel}</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows="5"
                      value={values.message}
                      onChange={handleChange}
                      placeholder={t.contact.messagePlaceholder}
                      aria-invalid={Boolean(errors.message)}
                    />
                    {errors.message && <span className="form-error">{errors.message}</span>}
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    fullWidth
                    loading={submitting}
                    icon={Send}
                  >
                    {submitting ? t.contact.submittingBtn : t.contact.submitBtn}
                  </Button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
