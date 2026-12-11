import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import SectionHeader from '../ui/SectionHeader';
import './TestimonialsSection.css';

const slideVariants = {
  enter: (direction) => ({
    x: direction >= 0 ? 72 : -72,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    x: direction >= 0 ? -72 : 72,
    opacity: 0,
  }),
};

export default function TestimonialsSection() {
  const [[activeIndex, direction], setSlideState] = useState([0, 1]);
  const { t } = useLanguage();
  const items = t.testimonials.items;

  const paginate = (newDirection) => {
    setSlideState(([prev]) => {
      const nextIndex = (prev + newDirection + items.length) % items.length;
      return [nextIndex, newDirection];
    });
  };

  const handleSelectDot = (idx) => {
    if (idx === activeIndex) return;
    setSlideState([idx, idx > activeIndex ? 1 : -1]);
  };

  const handleDragEnd = (_event, info) => {
    const swipeThreshold = 45;
    if (info.offset.x < -swipeThreshold || info.velocity.x < -300) {
      paginate(1);
    } else if (info.offset.x > swipeThreshold || info.velocity.x > 300) {
      paginate(-1);
    }
  };

  const current = items[activeIndex] || items[0];

  return (
    <section className="section section-ivory testimonials-section" id="testimonials">
      <div className="container-narrow">
        <SectionHeader
          eyebrow={t.testimonials.eyebrow}
          title={t.testimonials.title}
          subtitle={t.testimonials.subtitle}
        />

        <div className="testimonial-carousel" role="region" aria-label={t.testimonials.eyebrow}>
          <motion.div
            className="testimonial-carousel__card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -3, transition: { duration: 0.2 } }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <Quote size={34} className="testimonial-carousel__quote-icon" aria-hidden="true" />

            <div className="testimonial-carousel__viewport">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current.id}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.22}
                  onDragEnd={handleDragEnd}
                  className="testimonial-carousel__slide"
                >
                  <div
                    className="testimonial-carousel__stars"
                    aria-label="Rated 5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} size={17} fill="currentColor" aria-hidden="true" />
                    ))}
                  </div>

                  <blockquote className="testimonial-carousel__quote">
                    &ldquo;{current.quote}&rdquo;
                  </blockquote>

                  <div className="testimonial-carousel__author">
                    <p className="testimonial-carousel__name">{current.name}</p>
                    <p className="testimonial-carousel__role">{current.role}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="testimonial-carousel__controls">
              <button
                type="button"
                className="testimonial-carousel__arrow"
                onClick={() => paginate(-1)}
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={20} />
              </button>

              <div className="testimonial-carousel__dots" role="tablist" aria-label="Select testimonial">
                {items.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`Testimonial ${idx + 1} by ${item.name}`}
                    className={`testimonial-carousel__dot ${
                      idx === activeIndex ? 'testimonial-carousel__dot--active' : ''
                    }`}
                    onClick={() => handleSelectDot(idx)}
                  />
                ))}
              </div>

              <button
                type="button"
                className="testimonial-carousel__arrow"
                onClick={() => paginate(1)}
                aria-label="Next testimonial"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
