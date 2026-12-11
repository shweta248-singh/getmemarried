import { motion } from 'framer-motion';
import {
  HeartHandshake,
  ShieldCheck,
  BadgeCheck,
  Crown,
  ArrowRight,
} from 'lucide-react';
import SectionHeader from '../../components/ui/SectionHeader';
import Button from '../../components/ui/Button';
import HowItWorksSection from '../../components/landing/HowItWorksSection';
import SuccessStoriesSection from '../../components/landing/SuccessStoriesSection';
import { useLanguage } from '../../context/LanguageContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './AboutPage.css';

const ROLE_ICONS = [HeartHandshake, ShieldCheck, BadgeCheck, Crown];

export default function AboutPage() {
  const { t } = useLanguage();

  useDocumentTitle(
    `${t.about.eyebrow} — GetMeMarried`,
    t.about.subtitle
  );

  return (
    <div className="about-page">
      <section className="page-hero">
        <div className="container">
          <motion.div
            className="page-hero__inner"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="eyebrow">{t.about.eyebrow}</span>
            <h1 className="page-hero__title">{t.about.title}</h1>
            <p className="page-hero__subtitle">{t.about.subtitle}</p>
          </motion.div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="about-story__grid">
            <motion.div
              className="about-story__media"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.6 }}
            >
              <img
                src="/assets/images/about-heritage.jpg"
                alt="Sunlit heritage wedding courtyard framed by floral mandap and brass lanterns"
                className="about-story__image"
              />
            </motion.div>

            <motion.div
              className="about-story__content"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.6 }}
            >
              <span className="eyebrow eyebrow-left">{t.about.purposeEyebrow}</span>
              <h2>{t.about.purposeTitle}</h2>
              <p>{t.about.purposeP1}</p>
              <p>{t.about.purposeP2}</p>
            </motion.div>
          </div>

          <motion.div
            className="about-pathway"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.55 }}
          >
            <p className="about-pathway__label">{t.philosophy.pathwayLabel}</p>
            <div className="about-pathway__track">
              {t.philosophy.stages.map((stage, index) => (
                <div key={stage} className="about-pathway__stage">
                  <motion.span
                    className="about-pathway__pill"
                    whileHover={{ y: -2, scale: 1.03 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                  >
                    {stage}
                  </motion.span>
                  {index < t.philosophy.stages.length - 1 && (
                    <span className="about-pathway__arrow" aria-hidden="true">
                      →
                    </span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section section-ivory">
        <div className="container">
          <SectionHeader
            eyebrow={t.about.ecosystemEyebrow}
            title={t.about.ecosystemTitle}
            subtitle={t.about.ecosystemSubtitle}
          />

          <div className="roles-grid">
            {t.about.roles.map((item, idx) => {
              const Icon = ROLE_ICONS[idx] || HeartHandshake;
              return (
                <motion.article
                  key={item.role}
                  className="role-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -6, transition: { type: 'spring', stiffness: 280, damping: 20 } }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                >
                  <div className="role-card__header">
                    <div className="role-card__icon" aria-hidden="true">
                      <Icon size={22} />
                    </div>
                    <span className="role-card__badge">{item.access}</span>
                  </div>
                  <h3>{item.role}</h3>
                  <p>{item.description}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <HowItWorksSection />
      <SuccessStoriesSection />

      <section className="about-cta-band">
        <div className="container">
          <div className="about-cta">
            <Button to="/register" variant="primary" size="lg" icon={ArrowRight}>
              {t.about.ctaPrimary}
            </Button>
            <Button to="/contact" variant="outline" size="lg">
              {t.about.ctaSecondary}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
