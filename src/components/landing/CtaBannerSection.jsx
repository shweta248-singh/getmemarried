import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import Button from '../ui/Button';
import './CtaBannerSection.css';

export default function CtaBannerSection() {
  const { t } = useLanguage();

  return (
    <section className="section section-ivory cta-banner">
      <div className="container">
        <motion.div
          className="cta-banner__box"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55 }}
        >
          <span className="eyebrow">{t.ctaBanner.eyebrow}</span>
          <h2 className="cta-banner__title">{t.ctaBanner.title}</h2>
          <p className="cta-banner__text">{t.ctaBanner.text}</p>
          <div className="cta-banner__actions">
            <Button to="/register" variant="gold" size="lg" icon={ArrowRight}>
              {t.ctaBanner.primary}
            </Button>
            <Button to="/contact" variant="outline-light" size="lg">
              {t.ctaBanner.secondary}
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
