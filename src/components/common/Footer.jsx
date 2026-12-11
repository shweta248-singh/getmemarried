import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Linkedin,
  Facebook,
  Youtube,
  ShieldCheck,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import LegalModal from './LegalModal';
import { useLanguage } from '../../context/LanguageContext';
import './Footer.css';

export default function Footer() {
  const [legalModal, setLegalModal] = useState(null);
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <BrandLogo variant="light" />
          <p className="footer__description">{t.footer.description}</p>
          <div className="footer__trust-pill">
            <ShieldCheck size={16} />
            <span>{t.footer.trustPill}</span>
          </div>
          <div className="footer__socials" aria-label="Social Media">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="footer__social-link"
            >
              <Instagram size={18} />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="footer__social-link"
            >
              <Facebook size={18} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="footer__social-link"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="footer__social-link"
            >
              <Youtube size={18} />
            </a>
          </div>
        </div>

        <div className="footer__column">
          <h3 className="footer__heading">{t.footer.quickNav}</h3>
          <ul className="footer__links">
            <li><Link to="/">{t.footer.links.home}</Link></li>
            <li><Link to="/about">{t.footer.links.about}</Link></li>
            <li><Link to="/about#how-it-works">{t.footer.links.howItWorks}</Link></li>
            <li><Link to="/#services">{t.footer.links.services}</Link></li>
            <li><Link to="/#stories">{t.footer.links.stories}</Link></li>
            <li><Link to="/contact">{t.footer.links.contact}</Link></li>
          </ul>
        </div>

        <div className="footer__column">
          <h3 className="footer__heading">{t.footer.platform}</h3>
          <ul className="footer__links">
            <li><Link to="/register">{t.footer.links.register}</Link></li>
            <li><Link to="/login">{t.footer.links.login}</Link></li>
            <li><Link to="/#guardian-support">{t.footer.links.guardianSupport}</Link></li>
            <li><Link to="/join-guardian-team">Join Our Guardian Team</Link></li>
            <li><Link to="/#faq">{t.footer.links.faq}</Link></li>
            <li>
              <button
                type="button"
                className="footer__text-btn"
                onClick={() => setLegalModal('privacy')}
              >
                {t.footer.links.privacy}
              </button>
            </li>
            <li>
              <button
                type="button"
                className="footer__text-btn"
                onClick={() => setLegalModal('terms')}
              >
                {t.footer.links.terms}
              </button>
            </li>
          </ul>
        </div>

        <div className="footer__column">
          <h3 className="footer__heading">{t.footer.concierge}</h3>
          <ul className="footer__contact-list">
            <li>
              <Mail size={16} aria-hidden="true" />
              <span>concierge@getmemarried.example</span>
            </li>
            <li>
              <Phone size={16} aria-hidden="true" />
              <span>{t.footer.phone}</span>
            </li>
            <li>
              <MapPin size={16} aria-hidden="true" />
              <span>{t.footer.address}</span>
            </li>
          </ul>
          <p className="footer__demo-note">{t.footer.demoNote}</p>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>&copy; {currentYear} {t.footer.copyright}</p>
        </div>
      </div>

      <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
    </footer>
  );
}
