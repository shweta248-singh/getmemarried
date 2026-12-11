import { motion } from 'framer-motion';
import { Heart, MapPin } from 'lucide-react';
import { SUCCESS_STORIES } from '../../data/landingData';
import { useLanguage } from '../../context/LanguageContext';
import SectionHeader from '../ui/SectionHeader';
import './SuccessStoriesSection.css';

export default function SuccessStoriesSection() {
  const { t } = useLanguage();

  return (
    <section className="section section-white stories-section" id="stories">
      <div className="container">
        <SectionHeader
          eyebrow={t.stories.eyebrow}
          title={t.stories.title}
          subtitle={t.stories.subtitle}
        />

        <div className="stories-section__grid">
          {t.stories.items.map((story, index) => {
            const media = SUCCESS_STORIES[index];
            return (
              <motion.article
                key={story.id}
                className="story-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6, transition: { type: 'spring', stiffness: 280, damping: 20 } }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <div className="story-card__media">
                  <img
                    src={media?.image}
                    alt={`${story.coupleName} wedding portrait`}
                    className="story-card__image"
                    loading="lazy"
                  />
                  {media?.isDemo && (
                    <span className="story-card__demo-tag">{t.stories.demoTag}</span>
                  )}
                </div>

                <div className="story-card__body">
                  <div className="story-card__meta">
                    <MapPin size={14} aria-hidden="true" />
                    <span>{story.location}</span>
                  </div>

                  <h3 className="story-card__name">{story.coupleName}</h3>
                  <p className="story-card__quote">&ldquo;{story.quote}&rdquo;</p>

                  <div className="story-card__milestone">
                    <Heart size={14} aria-hidden="true" />
                    <span>{story.milestone}</span>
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
