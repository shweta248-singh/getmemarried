import { useEffect, useState } from 'react';
import './TypewriterText.css';

export default function TypewriterText({
  phrases = ['A Lifetime Together.'],
  typingSpeed = 72,
  deletingSpeed = 40,
  pauseMs = 2400,
  className = '',
}) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    const handler = (e) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (reducedMotion || phrases.length === 0) return undefined;

    const currentPhrase = phrases[phraseIndex % phrases.length];

    if (!isDeleting && charIndex === currentPhrase.length) {
      const pauseTimer = setTimeout(() => setIsDeleting(true), pauseMs);
      return () => clearTimeout(pauseTimer);
    }

    if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
      return undefined;
    }

    const stepTimer = setTimeout(
      () => {
        setCharIndex((prev) => prev + (isDeleting ? -1 : 1));
      },
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => clearTimeout(stepTimer);
  }, [charIndex, isDeleting, phraseIndex, phrases, typingSpeed, deletingSpeed, pauseMs, reducedMotion]);

  if (reducedMotion) {
    return <span className={`typewriter ${className}`}>{phrases[0]}</span>;
  }

  const currentPhrase = phrases[phraseIndex % phrases.length] || '';
  const visibleText = currentPhrase.slice(0, charIndex);

  return (
    <span className={`typewriter ${className}`} aria-label={phrases[0]}>
      <span className="typewriter__text" aria-hidden="true">
        {visibleText || '\u200B'}
      </span>
      <span className="typewriter__cursor" aria-hidden="true" />
    </span>
  );
}
