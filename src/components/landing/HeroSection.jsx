import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Sparkles } from 'lucide-react';
import Button from '../ui/Button';
import TypewriterText from '../ui/TypewriterText';
import { useLanguage } from '../../context/LanguageContext';
import './HeroSection.css';

const CEREMONY_SCENES = [
  {
    src: '/assets/images/ceremonies/hindu.jpg',
    label: 'Hindu Wedding Ceremony',
  },
  {
    src: '/assets/images/ceremonies/muslim.jpg',
    label: 'Muslim Nikah Ceremony',
  },
  {
    src: '/assets/images/ceremonies/christian.jpg',
    label: 'Christian Wedding Ceremony',
  },
  {
    src: '/assets/images/ceremonies/sikh.jpg',
    label: 'Sikh Anand Karaj Ceremony',
  },
];

export default function HeroSection() {
  const [videoFailed, setVideoFailed] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const videoRef = useRef(null);
  const navigate = useNavigate();
  const { language, t } = useLanguage();

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    videoEl.muted = true;
    videoEl.defaultMuted = true;
    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Fallback stage cycles smoothly across all religious wedding scenes if autoplay is blocked
      });
    }
  }, []);

  // Gentle crossfade cycle for fallback/poster layer before video is ready or if WebM is unsupported
  useEffect(() => {
    if (videoReady && !videoFailed) return undefined;
    const timer = window.setInterval(() => {
      setActiveSceneIndex((prev) => (prev + 1) % CEREMONY_SCENES.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [videoReady, videoFailed]);

  const scrollToHowItWorks = () => {
    const el = document.getElementById('how-it-works');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigate('/about#how-it-works');
    }
  };

  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero__media" aria-hidden="true">
        <div
          className={`hero__poster-stage ${
            videoReady && !videoFailed ? 'hero__poster-image--hidden' : ''
          }`}
        >
          {CEREMONY_SCENES.map((scene, idx) => (
            <img
              key={scene.src}
              src={scene.src}
              alt=""
              className={`hero__poster-image hero__poster-slide ${
                idx === activeSceneIndex ? 'hero__poster-slide--active' : ''
              }`}
            />
          ))}
        </div>

        {!videoFailed && (
          <video
            ref={videoRef}
            className={`hero__video ${videoReady ? 'hero__video--visible' : ''}`}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/assets/images/ceremonies/hindu.jpg"
            onCanPlay={() => setVideoReady(true)}
            onError={() => setVideoFailed(true)}
          >
            <source src="/assets/videos/hero-religions-marriage.webm" type="video/webm" />
          </video>
        )}
        <div className="hero__overlay" />
        <div className="hero__vignette" />
      </div>

      <div className="container hero__content">
        <motion.div
          className="hero__inner"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="hero__eyebrow">
            <Sparkles size={13} aria-hidden="true" />
            <span>{t.hero.eyebrow}</span>
          </span>

          <h1 className="hero__title">
            {t.hero.titleLine1}
            <br />
            <span className="hero__title-accent">
              <TypewriterText
                key={language}
                phrases={t.hero.typewriterPhrases}
                typingSpeed={68}
                deletingSpeed={38}
                pauseMs={2300}
              />
            </span>
          </h1>

          <p className="hero__description">{t.hero.description}</p>

          <div className="hero__actions">
            <Button to="/register" variant="gold" size="lg" icon={ArrowRight}>
              {t.hero.primaryCta}
            </Button>
            <Button
              type="button"
              variant="outline-light"
              size="lg"
              onClick={scrollToHowItWorks}
            >
              {t.hero.secondaryCta}
            </Button>
          </div>

          <div className="hero__pillars" aria-label="Key Platform Pillars">
            {t.hero.pillars.map((pillar, idx) => (
              <div key={pillar.value} style={{ display: 'contents' }}>
                <div className="hero__pillar-item">
                  <span className="hero__pillar-value">{pillar.value}</span>
                  <span className="hero__pillar-label">{pillar.label}</span>
                </div>
                {idx < t.hero.pillars.length - 1 && (
                  <span className="hero__pillar-divider" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <button
        type="button"
        onClick={scrollToHowItWorks}
        className="hero__scroll-cue"
        aria-label={t.hero.scrollCue}
      >
        <span>{t.hero.scrollCue}</span>
        <ChevronDown size={18} />
      </button>
    </section>
  );
}
