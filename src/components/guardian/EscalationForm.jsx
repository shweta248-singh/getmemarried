import { useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import Button from '../ui/Button';
import ConfirmationModal from './ConfirmationModal';

const ESCALATION_CATEGORIES = [
  'Timeline & Relocation Mismatch',
  'Unresponsive / Delayed Communication',
  'Mismatch in Marriage Intentions',
  'Family Pressure / Conflict',
  'Authenticity or Safety Concern',
  'Other',
];

export default function EscalationForm({ couples = [], defaultCoupleId = '', onSubmitEscalation }) {
  const [form, setForm] = useState({
    coupleId: defaultCoupleId || couples[0]?.id || '',
    category: ESCALATION_CATEGORIES[0],
    priority: 'Medium',
    description: '',
    supportingNotes: '',
  });
  const [errors, setErrors] = useState({});
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [createdId, setCreatedId] = useState('');

  useEffect(() => {
    if (defaultCoupleId) {
      setForm((p) => ({ ...p, coupleId: defaultCoupleId }));
    } else if (!form.coupleId && couples[0]?.id) {
      setForm((p) => ({ ...p, coupleId: couples[0].id }));
    }
  }, [defaultCoupleId, couples, form.coupleId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: '' }));
  };

  const handleValidateAndConfirm = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.coupleId) next.coupleId = 'Please select a couple or case.';
    if (!form.description.trim() || form.description.trim().length < 20) {
      next.description = 'Please describe the concern clearly (at least 20 characters).';
    }
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }
    setConfirmOpen(true);
  };

  const handleConfirmSubmit = async () => {
    const id = await onSubmitEscalation(form);
    setConfirmOpen(false);
    setCreatedId(id);
    setForm((p) => ({ ...p, description: '', supportingNotes: '' }));
  };

  return (
    <section className="gdn-card">
      <div className="gdn-card__header">
        <div>
          <h2 className="gdn-card__title">
            <AlertTriangle size={19} /> Raise an Escalation
          </h2>
        </div>
      </div>

      {createdId && (
        <div className="gdn-toast" role="status" style={{ marginBottom: '1rem' }}>
          <CheckCircle2 size={17} />
          <span>
            Escalation <strong>{createdId}</strong> logged locally and queued for demo Verification
            Team review.
          </span>
        </div>
      )}

      <form onSubmit={handleValidateAndConfirm} className="gdn-form-grid" noValidate>
        <div className="gdn-field">
          <label htmlFor="esc-couple">Select Couple / Case *</label>
          <select id="esc-couple" name="coupleId" value={form.coupleId} onChange={handleChange}>
            <option value="">Choose couple...</option>
            {couples.map((c) => (
              <option key={c.id} value={c.id}>
                {c.caseId} — {c.coupleNames}
              </option>
            ))}
          </select>
          {errors.coupleId && <span className="gdn-error">{errors.coupleId}</span>}
        </div>

        <div className="gdn-field">
          <label htmlFor="esc-category">Escalation Category *</label>
          <select id="esc-category" name="category" value={form.category} onChange={handleChange}>
            {ESCALATION_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="gdn-field gdn-field--full">
          <label htmlFor="esc-priority">Priority Level *</label>
          <select id="esc-priority" name="priority" value={form.priority} onChange={handleChange}>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Critical">Critical</option>
          </select>
        </div>

        <div className="gdn-field gdn-field--full">
          <label htmlFor="esc-desc">Description of Concern *</label>
          <textarea
            id="esc-desc"
            name="description"
            rows="3"
            value={form.description}
            onChange={handleChange}
            placeholder="Describe the concern objectively with observed facts..."
          />
          {errors.description && <span className="gdn-error">{errors.description}</span>}
        </div>

        <div className="gdn-field gdn-field--full">
          <label htmlFor="esc-notes">Supporting Notes (Optional)</label>
          <textarea
            id="esc-notes"
            name="supportingNotes"
            rows="2"
            value={form.supportingNotes}
            onChange={handleChange}
            placeholder="Session dates, follow-up attempts, or recommended intervention..."
          />
        </div>

        <div className="gdn-field gdn-field--full">
          <Button type="submit" variant="gold" size="md">
            Submit Escalation
          </Button>
        </div>
      </form>

      <ConfirmationModal
        open={confirmOpen}
        title="Confirm Escalation Submission"
        message={`Raise a ${form.priority} priority escalation under "${form.category}"? This will be logged in Escalation History.`}
        confirmLabel="Submit Escalation"
        variant="danger"
        onConfirm={handleConfirmSubmit}
        onCancel={() => setConfirmOpen(false)}
      />
    </section>
  );
}
