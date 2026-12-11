import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import './BrandLogo.css';

export default function BrandLogo({ variant = 'dark', size = 'md', onClick }) {
  const { t } = useLanguage();

  return (
    <Link
      to="/"
      className={`brand-logo brand-logo--${variant} brand-logo--${size}`}
      onClick={onClick}
      aria-label="GetMeMarried Home"
    >
      <span className="brand-logo__mark">
        <img
          src="/assets/images/brand-logo.png"
          alt="GetMeMarried emblem"
          className="brand-logo__img"
        />
      </span>
      <span className="brand-logo__text">
        <span className="brand-logo__name">GetMeMarried</span>
        <span className="brand-logo__tagline">{t.brand.tagline}</span>
      </span>
    </Link>
  );
}
