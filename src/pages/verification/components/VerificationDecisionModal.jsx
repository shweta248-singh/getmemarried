import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  MessageSquareMore,
  Flag,
  X,
  ShieldCheck,
} from 'lucide-react';
import Button from '../../../components/ui/Button';

const DECISION_CONFIG = {
  Approved: {
    title: 'Approve Verification Case',
    subtitle:
      'Marks the couple verified, updates shared case & Dater status, notifies the Guardian, and triggers the configured demo commission rule.',
    noteLabel: 'Approval Confirmation Note *',
    placeholder: 'e.g., Confirmed mutual intention, profile details, and Guardian report RPT-701.',
    confirmLabel: 'Confirm & Approve Case',
    variant: 'gold',
    icon: CheckCircle2,
  },
  Declined: {
    title: 'Decline Verification Case',
    subtitle:
      'Moves this case to Completed Verification (Declined), records your decision reason, and notifies the Guardian.',
    noteLabel: 'Required Decline Reason *',
    placeholder: 'State clear verification findings explaining why the case is declined...',
    confirmLabel: 'Confirm Decline',
    variant: 'primary',
    icon: XCircle,
  },
  'More Information Required': {
    title: 'Request More Information',
    subtitle:
      'Sends a structured clarification request to the assigned Guardian while keeping this case active in review.',
    noteLabel: 'Information Needed From Guardian *',
    placeholder: 'Specify what follow-up confirmation or details the Guardian must submit...',
    confirmLabel: 'Send Information Request',
    variant: 'gold',
    icon: MessageSquareMore,
  },
  Flagged: {
    title: 'Flag Case for Investigation',
    subtitle:
      'Flags this case, opens an active entry in Investigations, logs the activity timeline, and alerts the Guardian.',
    noteLabel: 'Required Flag / Escalation Reason *',
    placeholder: 'Describe concerns, inconsistencies, or safeguarding risks requiring investigation...',
    confirmLabel: 'Flag & Open Investigation',
    variant: 'primary',
    icon: Flag,
  },
};

export default function VerificationDecisionModal({
  open,
  decision,
  caseItem,
  onConfirm,
  onCancel,
}) {
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) {
      setNote('');
      setError('');
      return undefined;
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onCancel]);

  if (!open || !decision || !caseItem) return null;

  const cfg = DECISION_CONFIG[decision] || DECISION_CONFIG.Approved;
  const Icon = cfg.icon;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (note.trim().length < 5) {
      setError('Please enter a detailed decision note or reason (at least 5 characters).');
      return;
    }
    onConfirm(note.trim());
  };

  return (
    <div
      className="gdn-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vrf-decision-title"
      onClick={onCancel}
    >
      <div className="gdn-modal" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '0.75rem',
            marginBottom: '0.85rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <Icon size={22} style={{ color: 'var(--color-champagne-gold)' }} />
            <div>
              <span className="gdn-badge gdn-badge--gold" style={{ marginBottom: '0.25rem' }}>
                {caseItem.id}
              </span>
              <h3 id="vrf-decision-title" style={{ fontSize: '1.25rem' }}>
                {cfg.title}
              </h3>
            </div>
          </div>
          <button type="button" onClick={onCancel} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '0.85rem' }}>
          {cfg.subtitle}
        </p>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.6rem 0.8rem',
            borderRadius: '10px',
            backgroundColor: 'var(--bg-page)',
            border: '1px solid var(--color-border-light)',
            fontSize: '0.82rem',
            marginBottom: '1rem',
          }}
        >
          <ShieldCheck size={16} style={{ color: 'var(--color-champagne-gold)', flexShrink: 0 }} />
          <span>
            Couple: <strong>{caseItem.coupleNames}</strong> • Guardian:{' '}
            <strong>{caseItem.guardian?.name}</strong> • Report: <strong>{caseItem.reportId}</strong>
          </span>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="gdn-field" style={{ marginBottom: '1rem' }}>
            <label htmlFor="vrf-decision-note">{cfg.noteLabel}</label>
            <textarea
              id="vrf-decision-note"
              rows="4"
              value={note}
              onChange={(e) => {
                setNote(e.target.value);
                setError('');
              }}
              placeholder={cfg.placeholder}
            />
            {error && <span className="gdn-error">{error}</span>}
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem' }}>
            <Button type="button" variant="outline" size="sm" onClick={onCancel}>
              Cancel
            </Button>
            <Button type="submit" variant={cfg.variant} size="sm">
              {cfg.confirmLabel}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
