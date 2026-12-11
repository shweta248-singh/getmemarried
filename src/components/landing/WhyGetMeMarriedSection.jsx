import { motion } from 'framer-motion';
import { Heart, Sparkles, Users, Award, BadgeCheck, Lock } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import SectionHeader from '../ui/SectionHeader';
import './WhyGetMeMarriedSection.css';

const BENEFIT_ICONS = [Heart, Sparkles, Users, Award, BadgeCheck, Lock];

export default function WhyGetMeMarriedSection() {
  const { t } = useLanguage();

  return (
    <section className="section section-green why-section" id="services">
      <div className="container">
        <SectionHeader
          theme="light"
          eyebrow={t.why.eyebrow}
          title={t.why.title}
          subtitle={t.why.subtitle}
        />

        <div className="why-section__grid">
          {t.why.benefits.map((benefit, index) => {
            const IconComponent = BENEFIT_ICONS[index] || Heart;
            return (
                <motion.div
                key={benefit.title}
                className="benefit-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6, transition: { type: 'spring', stiffness: 280, damping: 20 } }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
              >
                <div className="benefit-card__icon" aria-hidden="true">
                  <IconComponent size={22} strokeWidth={1.75} />
                </div>
                <h3 className="benefit-card__title">{benefit.title}</h3>
                <p className="benefit-card__desc">{benefit.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
