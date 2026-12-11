import { motion } from 'framer-motion';
import {
  Heart,
  ArrowRight,
  UserPlus,
  FileText,
  Compass,
  Sparkles,
  MessageSquareHeart,
  Gem,
  ShieldCheck,
  BadgeCheck,
  Crown,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import Button from '../ui/Button';
import './PhilosophySection.css';

const STAGE_ICONS = [
  UserPlus,
  FileText,
  Compass,
  Heart,
  Sparkles,
  MessageSquareHeart,
  Gem,
  ShieldCheck,
  BadgeCheck,
  Crown,
];

export default function PhilosophySection() {
  const { t } = useLanguage();

  return (
    <section className="section section-ivory philosophy" id="philosophy">
      <div className="container">
        <div className="philosophy__grid">
          <motion.div
            className="philosophy__visual"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="philosophy__frame">
              <img
                src="/assets/images/philosophy-couple.jpg"
                alt="Bride and groom walking together along a sunlit sandstone colonnade"
                className="philosophy__image"
                loading="lazy"
              />
            </div>

            <motion.div
              className="philosophy__quote-card"
              whileHover={{ y: -3, transition: { type: 'spring', stiffness: 280, damping: 22 } }}
            >
              <Heart size={18} className="philosophy__quote-icon" aria-hidden="true" />
              <p>&ldquo;{t.philosophy.quote}&rdquo;</p>
            </motion.div>
          </motion.div>

          <motion.div
            className="philosophy__content"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="eyebrow eyebrow-left">{t.philosophy.eyebrow}</span>
            <h2 className="philosophy__title">{t.philosophy.title}</h2>
            <p className="philosophy__lead">{t.philosophy.lead}</p>

            <div className="philosophy__pillars">
              {t.philosophy.pillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.title}
                  className="philosophy__pillar"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -3, transition: { type: 'spring', stiffness: 300, damping: 22 } }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.42, delay: idx * 0.06 }}
                >
                  <span className="philosophy__pillar-num">0{idx + 1}</span>
                  <div>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="philosophy__cta">
              <Button to="/about" variant="outline" icon={ArrowRight}>
                {t.philosophy.cta}
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="philosophy__pathway"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55 }}
        >
          <div className="philosophy__pathway-head">
            <span className="philosophy__pathway-rule" aria-hidden="true" />
            <p className="philosophy__pathway-label">{t.philosophy.pathwayLabel}</p>
            <span className="philosophy__pathway-rule" aria-hidden="true" />
          </div>

          <div className="philosophy__pathway-track">
            {t.philosophy.stages.map((stage, index) => {
              const StageIcon = STAGE_ICONS[index] || Sparkles;
              const isMilestone = index >= 6;
              return (
                <motion.div
                  key={stage}
                  className={`philosophy__stage-card ${
                    isMilestone ? 'philosophy__stage-card--milestone' : ''
                  }`}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -5, scale: 1.02, transition: { type: 'spring', stiffness: 320, damping: 20 } }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.35, delay: index * 0.03 }}
                >
                  <div className="philosophy__stage-top">
                    <span className="philosophy__stage-icon" aria-hidden="true">
                      <StageIcon size={18} strokeWidth={2} />
                    </span>
                    <span className="philosophy__stage-num">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <span className="philosophy__stage-title">{stage}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
