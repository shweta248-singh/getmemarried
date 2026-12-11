import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  UserCheck,
  Compass,
  MessageSquareHeart,
  Gem,
  ShieldCheck,
  HeartHandshake,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import SectionHeader from '../ui/SectionHeader';
import './HowItWorksSection.css';

const STEP_ICONS = [
  UserCheck,
  Compass,
  MessageSquareHeart,
  Gem,
  ShieldCheck,
  HeartHandshake,
];

const STEP_BACKGROUNDS = [
  {
    image: '/assets/images/philosophy-couple.jpg',
    alt: 'Couple walking gracefully along a sandstone colonnade',
    position: 'center 25%',
  },
  {
    image: '/assets/images/story-couple-2.jpg',
    alt: 'Couple in traditional attire walking through a heritage palace garden',
    position: 'center 22%',
  },
  {
    image: '/assets/images/story-couple-3.jpg',
    alt: 'Couple sharing a candid conversation at a candlelit table',
    position: 'center 28%',
  },
  {
    image: '/assets/images/story-couple-1.jpg',
    alt: 'Joyful couple smiling together with rose and jasmine garlands',
    position: 'center 20%',
  },
  {
    image: '/assets/images/guardian-guidance.jpg',
    alt: 'Couple in thoughtful counselling conversation with a Guardian mentor',
    position: 'center 30%',
  },
  {
    image: '/assets/images/hero-wedding-poster.jpg',
    alt: 'Bride and groom beneath a candlelit floral wedding mandap',
    position: 'center 30%',
  },
];

export default function HowItWorksSection() {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STEP_BACKGROUNDS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      className="section section-white how-it-works"
      id="how-it-works"
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Ambient crossfading background across the entire section */}
      <div className="how-it-works__ambient" aria-hidden="true">
        {STEP_BACKGROUNDS.map((bg, idx) => (
          <img
            key={bg.image}
            src={bg.image}
            alt=""
            className={`how-it-works__ambient-img ${
              idx === activeIndex ? 'how-it-works__ambient-img--active' : ''
            }`}
            style={{ objectPosition: bg.position }}
            loading="lazy"
          />
        ))}
        <div className="how-it-works__ambient-veil" />
      </div>

      <div className="container how-it-works__container">
        <SectionHeader
          eyebrow={t.howItWorks.eyebrow}
          title={t.howItWorks.title}
          subtitle={t.howItWorks.subtitle}
        />

        <div className="how-it-works__grid">
          {t.howItWorks.steps.map((item, index) => {
            const IconComponent = STEP_ICONS[index] || UserCheck;
            const bgMeta = STEP_BACKGROUNDS[index] || STEP_BACKGROUNDS[0];
            const isHighlighted = index === activeIndex;

            return (
              <motion.article
                key={item.step}
                className={`step-card ${isHighlighted ? 'step-card--active' : ''}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -7, transition: { type: 'spring', stiffness: 280, damping: 20 } }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                onMouseEnter={() => {
                  setActiveIndex(index);
                  setIsPaused(true);
                }}
                onFocus={() => {
                  setActiveIndex(index);
                  setIsPaused(true);
                }}
                onBlur={() => setIsPaused(false)}
              >
                <div className="step-card__media">
                  <img
                    src={bgMeta.image}
                    alt={bgMeta.alt}
                    className="step-card__bg-img"
                    style={{ objectPosition: bgMeta.position }}
                    loading="lazy"
                  />
                  <div className="step-card__bg-veil" aria-hidden="true" />
                  <div className="step-card__top">
                    <div className="step-card__icon" aria-hidden="true">
                      <IconComponent size={20} strokeWidth={1.75} />
                    </div>
                    <span className="step-card__number">{item.step}</span>
                  </div>
                </div>

                <div className="step-card__content">
                  <h3 className="step-card__title">{item.title}</h3>
                  <p className="step-card__description">{item.description}</p>

                  <div className="step-card__connector" aria-hidden="true">
                    <span className="step-card__dot" />
                    <span className="step-card__line" />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
