import { useEffect, useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import Button from '../../../components/ui/Button';

export default function AdminActionModal({
  open,
  title,
  message,
  confirmLabel = 'Confirm Action',
  variant = 'gold',
  requireReason = true,
  reasonLabel = 'Administrative Reason / Audit Note *',
  reasonPlaceholder = 'Enter required reason for the append-only Audit Log...',
  onConfirm,
  onCancel,
}) {
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) {
      setReason('');
      setError('');
      return undefined;
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onCancel]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (requireReason && reason.trim().length < 5) {
      setError('Please provide an audit reason (at least 5 characters).');
      return;
    }
    onConfirm(reason.trim());
  };

  return (
    <div className="gdn-modal-backdrop" role="dialog" aria-modal="true" onClick={onCancel}>
      <div className="gdn-modal gdn-modal--sm" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '0.75rem',
            marginBottom: '0.75rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
            <AlertTriangle size={20} style={{ color: 'var(--color-champagne-gold)' }} />
            <h3 style={{ fontSize: '1.18rem' }}>{title}</h3>
          </div>
          <button type="button" onClick={onCancel} aria-label="Close confirmation">
            <X size={18} />
          </button>
        </div>

        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '0.9rem' }}>
          {message}
        </p>

        <form onSubmit={handleSubmit}>
          {requireReason && (
            <div className="gdn-field" style={{ marginBottom: '0.95rem' }}>
              <label htmlFor="adm-action-reason">{reasonLabel}</label>
              <textarea
                id="adm-action-reason"
                rows="3"
                value={reason}
                onChange={(e) => {
                  setReason(e.target.value);
                  setError('');
                }}
                placeholder={reasonPlaceholder}
              />
              {error && <span className="gdn-error">{error}</span>}
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem' }}>
            <Button type="button" variant="outline" size="sm" onClick={onCancel}>
              Cancel
            </Button>
            <Button type="submit" variant={variant} size="sm">
              {confirmLabel}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
