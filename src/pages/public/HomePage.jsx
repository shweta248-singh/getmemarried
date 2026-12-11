import HeroSection from '../../components/landing/HeroSection';
import PhilosophySection from '../../components/landing/PhilosophySection';
import WhyGetMeMarriedSection from '../../components/landing/WhyGetMeMarriedSection';
import GuardianSupportSection from '../../components/landing/GuardianSupportSection';
import SuccessStoriesSection from '../../components/landing/SuccessStoriesSection';
import TestimonialsSection from '../../components/landing/TestimonialsSection';
import FaqSection from '../../components/landing/FaqSection';
import CtaBannerSection from '../../components/landing/CtaBannerSection';
import { useLanguage } from '../../context/LanguageContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export default function HomePage() {
  const { t } = useLanguage();

  useDocumentTitle(
    `GetMeMarried — ${t.hero.titleLine1} ${t.hero.typewriterPhrases[0]}`,
    t.hero.description
  );

  return (
    <>
      <HeroSection />
      <PhilosophySection />
      <WhyGetMeMarriedSection />
      <GuardianSupportSection />
      <SuccessStoriesSection />
      <TestimonialsSection />
      <FaqSection />
      <CtaBannerSection />
    </>
  );
}
