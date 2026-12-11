import { motion } from 'framer-motion';
import { CheckCircle2, Shield, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import './GuardianSupportSection.css';

export default function GuardianSupportSection() {
  const { t } = useLanguage();

  return (
    <section className="section section-ivory guardian-section" id="guardian-support">
      <div className="container">
        <div className="guardian-section__grid">
          <motion.div
            className="guardian-section__content"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.6 }}
          >
            <span className="eyebrow eyebrow-left">{t.guardian.eyebrow}</span>
            <h2 className="guardian-section__title">{t.guardian.title}</h2>
            <p className="guardian-section__lead">
              {t.guardian.leadPrefix}
              <strong>{t.guardian.leadStrong}</strong>
              {t.guardian.leadSuffix}
            </p>

            <div className="guardian-section__features">
              {t.guardian.features.map((item, idx) => (
                <motion.div
                  key={item.title}
                  className="guardian-feature"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ x: 4, transition: { duration: 0.2 } }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                >
                  <CheckCircle2 size={20} className="guardian-feature__icon" aria-hidden="true" />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="guardian-section__note"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -2 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45 }}
            >
              <Shield size={18} aria-hidden="true" />
              <p>{t.guardian.note}</p>
            </motion.div>

            <div style={{ marginTop: '1.15rem' }}>
              <Link
                to="/join-guardian-team"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontWeight: 600,
                  fontSize: '0.92rem',
                  color: 'var(--color-deep-green)',
                  textDecoration: 'underline',
                  textUnderlineOffset: '4px',
                }}
              >
                <span>Join Our Guardian Team</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="guardian-section__media"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.6 }}
          >
            <div className="guardian-section__image-wrap">
              <img
                src="/assets/images/guardian-guidance.jpg"
                alt="Couple in a thoughtful conversation with an experienced Guardian mentor"
                className="guardian-section__image"
                loading="lazy"
              />
            </div>

            <motion.div
              className="guardian-section__badge-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4, transition: { type: 'spring', stiffness: 280, damping: 20 } }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.12 }}
            >
              <span className="guardian-section__badge-label">{t.guardian.badgeLabel}</span>
              <p className="guardian-section__badge-text">{t.guardian.badgeText}</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
