import { useEffect, useState } from 'react';
import { FileText, CheckCircle2 } from 'lucide-react';
import Button from '../ui/Button';

const INITIAL_REPORT = {
  coupleId: '',
  contacted: 'Yes',
  contactDate: new Date().toISOString().slice(0, 10),
  contactMethod: 'Video Call',
  relationshipConfirmed: 'Yes',
  marriageIntentionConfirmed: 'Yes',
  progressingPositively: 'Yes',
  counsellingCompleted: 'Yes',
  counsellingRequired: 'No',
  concernsPresent: 'No',
  recommendation: 'Continue',
  observations: '',
  counsellingDetails: '',
  concernsRisks: '',
  recommendationsText: '',
  additionalNotes: '',
  confirmedByGuardian: false,
};

export default function ReportForm({ couples = [], defaultCoupleId = '', onSubmitReport }) {
  const [form, setForm] = useState({
    ...INITIAL_REPORT,
    coupleId: defaultCoupleId || couples[0]?.id || '',
  });
  const [errors, setErrors] = useState({});
  const [submittedId, setSubmittedId] = useState('');

  useEffect(() => {
    if (defaultCoupleId) {
      setForm((prev) => ({ ...prev, coupleId: defaultCoupleId }));
    } else if (!form.coupleId && couples[0]?.id) {
      setForm((prev) => ({ ...prev, coupleId: couples[0].id }));
    }
  }, [defaultCoupleId, couples, form.coupleId]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const next = {};
    const today = new Date().toISOString().slice(0, 10);

    if (!form.coupleId) next.coupleId = 'Please select an assigned couple.';
    if (!form.contactDate) {
      next.contactDate = 'Contact date is required.';
    } else if (form.contactDate > today) {
      next.contactDate = 'Contact date cannot be in the future.';
    }

    if (!form.observations.trim() || form.observations.trim().length < 20) {
      next.observations = 'Please provide at least 20 characters for Guardian observations.';
    } else if (form.observations.trim().length > 1000) {
      next.observations = 'Observations must be under 1000 characters.';
    }

    if (form.counsellingDetails.trim().length > 800) {
      next.counsellingDetails = 'Counselling details must be under 800 characters.';
    }
    if (form.concernsRisks.trim().length > 800) {
      next.concernsRisks = 'Concerns & risks must be under 800 characters.';
    }
    if (!form.recommendationsText.trim() || form.recommendationsText.trim().length < 10) {
      next.recommendationsText = 'Please provide a brief recommendation summary (10+ characters).';
    }
    if (form.additionalNotes.trim().length > 600) {
      next.additionalNotes = 'Additional notes must be under 600 characters.';
    }

    if (!form.confirmedByGuardian) {
      next.confirmedByGuardian = 'Please confirm that the report reflects your accurate Guardian assessment.';
    }

    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const reportId = await onSubmitReport(form);
    setSubmittedId(reportId);
    setForm({
      ...INITIAL_REPORT,
      coupleId: form.coupleId,
    });
    setErrors({});
  };

  return (
    <section className="gdn-card">
      <div className="gdn-card__header">
        <div>
          <h2 className="gdn-card__title">
            <FileText size={19} /> Guardian Progress Report Form
          </h2>
        </div>
      </div>

      {submittedId && (
        <div className="gdn-toast" role="status" style={{ marginBottom: '1rem' }}>
          <CheckCircle2 size={18} />
          <span>
            Report <strong>{submittedId}</strong> logged locally in Report History and couple case
            timeline updated (no server submission).
          </span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="gdn-form-grid" noValidate>
        <div className="gdn-field gdn-field--full">
          <label htmlFor="rpt-couple">1. Select Couple / Assignment ID *</label>
          <select id="rpt-couple" name="coupleId" value={form.coupleId} onChange={handleChange}>
            <option value="">Choose assigned couple...</option>
            {couples.map((c) => (
              <option key={c.id} value={c.id}>
                {c.assignmentId} — {c.coupleNames} ({c.caseStatus})
              </option>
            ))}
          </select>
          {errors.coupleId && <span className="gdn-error">{errors.coupleId}</span>}
        </div>

        <div className="gdn-field">
          <label htmlFor="rpt-contacted">2. Have you contacted the couple? *</label>
          <select id="rpt-contacted" name="contacted" value={form.contacted} onChange={handleChange}>
            <option value="Yes">Yes</option>
            <option value="Attempted - Awaiting Reply">Attempted — Awaiting Reply</option>
            <option value="No">No</option>
          </select>
        </div>

        <div className="gdn-field">
          <label htmlFor="rpt-date">Contact Date *</label>
          <input
            id="rpt-date"
            name="contactDate"
            type="date"
            max={new Date().toISOString().slice(0, 10)}
            value={form.contactDate}
            onChange={handleChange}
          />
          {errors.contactDate && <span className="gdn-error">{errors.contactDate}</span>}
        </div>

        <div className="gdn-field">
          <label htmlFor="rpt-method">Contact Method *</label>
          <select id="rpt-method" name="contactMethod" value={form.contactMethod} onChange={handleChange}>
            <option value="Phone">Phone</option>
            <option value="Video Call">Video Call</option>
            <option value="In Person">In Person</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="gdn-field">
          <label htmlFor="rpt-rel-conf">3. Has the couple confirmed their relationship? *</label>
          <select
            id="rpt-rel-conf"
            name="relationshipConfirmed"
            value={form.relationshipConfirmed}
            onChange={handleChange}
          >
            <option value="Yes">Yes</option>
            <option value="Needs More Discussion">Needs More Discussion</option>
            <option value="No">No</option>
          </select>
        </div>

        <div className="gdn-field">
          <label htmlFor="rpt-mar-conf">Have both parties confirmed marriage intention? *</label>
          <select
            id="rpt-mar-conf"
            name="marriageIntentionConfirmed"
            value={form.marriageIntentionConfirmed}
            onChange={handleChange}
          >
            <option value="Yes">Yes</option>
            <option value="Partial / Clarifying Timeline">Partial / Clarifying Timeline</option>
            <option value="No">No</option>
          </select>
        </div>

        <div className="gdn-field">
          <label htmlFor="rpt-positive">4. Is the relationship progressing positively? *</label>
          <select
            id="rpt-positive"
            name="progressingPositively"
            value={form.progressingPositively}
            onChange={handleChange}
          >
            <option value="Yes">Yes</option>
            <option value="Neutral / Steady">Neutral / Steady</option>
            <option value="No">No</option>
          </select>
        </div>

        <div className="gdn-field">
          <label htmlFor="rpt-counsel-done">Counselling completed? *</label>
          <select
            id="rpt-counsel-done"
            name="counsellingCompleted"
            value={form.counsellingCompleted}
            onChange={handleChange}
          >
            <option value="Yes">Yes</option>
            <option value="In Progress">In Progress</option>
            <option value="No">No</option>
          </select>
        </div>

        <div className="gdn-field">
          <label htmlFor="rpt-counsel">Additional counselling required?</label>
          <select
            id="rpt-counsel"
            name="counsellingRequired"
            value={form.counsellingRequired}
            onChange={handleChange}
          >
            <option value="No">No</option>
            <option value="Yes - Routine Check-in">Yes — Routine Check-in</option>
            <option value="Yes - Focused Mediation">Yes — Focused Mediation</option>
          </select>
        </div>

        <div className="gdn-field">
          <label htmlFor="rpt-concerns">Are there any concerns?</label>
          <select
            id="rpt-concerns"
            name="concernsPresent"
            value={form.concernsPresent}
            onChange={handleChange}
          >
            <option value="No">No</option>
            <option value="Minor Differences">Minor Differences</option>
            <option value="Yes - Needs Attention">Yes — Needs Attention</option>
          </select>
        </div>

        <div className="gdn-field gdn-field--full">
          <label htmlFor="rpt-rec">5. Guardian Recommendation *</label>
          <select
            id="rpt-rec"
            name="recommendation"
            value={form.recommendation}
            onChange={handleChange}
          >
            <option value="Continue">Continue</option>
            <option value="Continue with Monitoring">Continue with Monitoring</option>
            <option value="Needs Intervention">Needs Intervention</option>
            <option value="Escalate">Escalate</option>
            <option value="Recommend Suspension / Investigation">
              Recommend Suspension / Investigation
            </option>
          </select>
        </div>

        <div className="gdn-field gdn-field--full">
          <label htmlFor="rpt-obs">6. Guardian Observations * (20–1000 chars)</label>
          <textarea
            id="rpt-obs"
            name="observations"
            rows="3"
            value={form.observations}
            onChange={handleChange}
            placeholder="Summarize couple communication, mutual respect, and marriage readiness..."
          />
          {errors.observations && <span className="gdn-error">{errors.observations}</span>}
        </div>

        <div className="gdn-field">
          <label htmlFor="rpt-cdetails">Counselling Details</label>
          <textarea
            id="rpt-cdetails"
            name="counsellingDetails"
            rows="2"
            value={form.counsellingDetails}
            onChange={handleChange}
            placeholder="Topics discussed during guidance session..."
          />
          {errors.counsellingDetails && <span className="gdn-error">{errors.counsellingDetails}</span>}
        </div>

        <div className="gdn-field">
          <label htmlFor="rpt-risks">Concerns and Risks</label>
          <textarea
            id="rpt-risks"
            name="concernsRisks"
            rows="2"
            value={form.concernsRisks}
            onChange={handleChange}
            placeholder="Note any family, timeline, or compatibility risks..."
          />
          {errors.concernsRisks && <span className="gdn-error">{errors.concernsRisks}</span>}
        </div>

        <div className="gdn-field">
          <label htmlFor="rpt-rectext">Recommendations Summary *</label>
          <textarea
            id="rpt-rectext"
            name="recommendationsText"
            rows="2"
            value={form.recommendationsText}
            onChange={handleChange}
            placeholder="Clear next steps for couple or Verification Team..."
          />
          {errors.recommendationsText && (
            <span className="gdn-error">{errors.recommendationsText}</span>
          )}
        </div>

        <div className="gdn-field">
          <label htmlFor="rpt-notes">Additional Notes</label>
          <textarea
            id="rpt-notes"
            name="additionalNotes"
            rows="2"
            value={form.additionalNotes}
            onChange={handleChange}
            placeholder="Optional context or next milestone timing..."
          />
          {errors.additionalNotes && <span className="gdn-error">{errors.additionalNotes}</span>}
        </div>

        <div className="gdn-field gdn-field--full">
          <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem', cursor: 'pointer' }}>
            <input
              type="checkbox"
              name="confirmedByGuardian"
              checked={form.confirmedByGuardian}
              onChange={handleChange}
              style={{ width: 16, height: 16, marginTop: 2, accentColor: 'var(--color-champagne-gold)' }}
            />
            <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              7. I confirm this progress report accurately represents my Guardian review (local
              demonstration submission).
            </span>
          </label>
          {errors.confirmedByGuardian && (
            <span className="gdn-error">{errors.confirmedByGuardian}</span>
          )}
        </div>

        <div className="gdn-field gdn-field--full">
          <Button type="submit" variant="gold" size="md">
            Submit Progress Report
          </Button>
        </div>
      </form>
    </section>
  );
}
