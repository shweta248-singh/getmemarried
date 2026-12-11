import { useEffect, useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import Button from '../ui/Button';

export default function ConfirmationModal({
  open,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'primary',
  requireReason = false,
  reasonLabel = 'Reason *',
  reasonPlaceholder = 'Please provide a brief reason...',
  onConfirm,
  onCancel,
}) {
  const [reason, setReason] = useState('');
  const [reasonError, setReasonError] = useState('');

  useEffect(() => {
    if (!open) {
      setReason('');
      setReasonError('');
      return undefined;
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onCancel]);

  if (!open) return null;

  const handleConfirmClick = () => {
    if (requireReason && reason.trim().length < 5) {
      setReasonError('Please enter a brief reason (at least 5 characters).');
      return;
    }
    onConfirm(reason.trim());
  };

  return (
    <div
      className="gdn-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gdn-confirm-title"
      onClick={onCancel}
    >
      <div className="gdn-modal gdn-modal--sm" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '0.75rem',
            marginBottom: '0.85rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <AlertTriangle size={20} style={{ color: 'var(--color-champagne-gold)' }} />
            <h3 id="gdn-confirm-title" style={{ fontSize: '1.22rem' }}>
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close modal"
            style={{ color: 'var(--text-muted)' }}
          >
            <X size={18} />
          </button>
        </div>

        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
          {message}
        </p>

        {requireReason && (
          <div className="gdn-field" style={{ marginBottom: '1rem' }}>
            <label htmlFor="gdn-confirm-reason">{reasonLabel}</label>
            <textarea
              id="gdn-confirm-reason"
              rows="3"
              value={reason}
              onChange={(e) => {
                setReason(e.target.value);
                setReasonError('');
              }}
              placeholder={reasonPlaceholder}
            />
            {reasonError && <span className="gdn-error">{reasonError}</span>}
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem' }}>
          <Button variant="outline" size="sm" onClick={onCancel}>
            {cancelLabel}
          </Button>
          <Button
            variant={variant === 'danger' ? 'gold' : 'primary'}
            size="sm"
            onClick={handleConfirmClick}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
