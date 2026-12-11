import { ArrowLeft } from 'lucide-react';
import Button from '../../components/ui/Button';
import { useLanguage } from '../../context/LanguageContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './NotFoundPage.css';

export default function NotFoundPage() {
  const { t } = useLanguage();
  useDocumentTitle(`${t.notFound.title} — GetMeMarried`);

  return (
    <section className="not-found-page">
      <div className="container not-found-page__inner">
        <span className="eyebrow">{t.notFound.eyebrow}</span>
        <h1>{t.notFound.title}</h1>
        <p>{t.notFound.body}</p>
        <Button to="/" variant="primary" size="lg" icon={ArrowLeft} iconPosition="left">
          {t.notFound.cta}
        </Button>
      </div>
    </section>
  );
}
