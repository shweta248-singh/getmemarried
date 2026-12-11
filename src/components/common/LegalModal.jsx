import { useEffect } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import './LegalModal.css';

export default function LegalModal({ type, onClose }) {
  const { t } = useLanguage();

  useEffect(() => {
    if (!type) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [type, onClose]);

  if (!type || !t.legal[type]) return null;
  const doc = t.legal[type];

  return (
    <div
      className="legal-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div className="legal-modal" onClick={(e) => e.stopPropagation()}>
        <div className="legal-modal__header">
          <div>
            <h3 id="legal-modal-title">{doc.title}</h3>
            <p className="legal-modal__meta">{doc.updated}</p>
          </div>
          <button
            type="button"
            className="legal-modal__close"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        <div className="legal-modal__body">
          {doc.sections.map((section) => (
            <div key={section.heading} className="legal-modal__section">
              <h4>{section.heading}</h4>
              <p>{section.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
