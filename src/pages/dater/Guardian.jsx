import { useState } from 'react';
import {
  ShieldCheck,
  Mail,
  Phone,
  Calendar,
  CheckCircle2,
  Clock,
  Gem,
  ArrowRight,
  Languages,
  Upload,
  FileCheck2,
  Sparkles,
} from 'lucide-react';
import Button from '../../components/ui/Button';
import { useDater } from '../../context/DaterContext';

export default function Guardian() {
  const {
    profile,
    assignedGuardian,
    guardianHistory,
    verification,
    marriageJourney,
    requestGuardianCheckIn,
    submitVerificationPackage,
  } = useDater();

  const [checkInNote, setCheckInNote] = useState('');
  const [checkInToast, setCheckInToast] = useState('');
  const [checkInError, setCheckInError] = useState('');

  const [verifForm, setVerifForm] = useState({
    documentType: verification?.documentType || 'Passport',
    documentNumber: '',
    fullLegalName:
      verification?.fullLegalName ||
      `${profile?.firstName || ''} ${profile?.lastName || ''}`.trim(),
    city: verification?.city || profile?.city || '',
    notes: '',
  });
  const [verifFile, setVerifFile] = useState(null);
  const [verifLoading, setVerifLoading] = useState(false);
  const [verifToast, setVerifToast] = useState('');
  const [verifError, setVerifError] = useState('');

  const handleRequestCheckIn = async (e) => {
    e.preventDefault();
    setCheckInError('');
    setCheckInToast('');
    try {
      await requestGuardianCheckIn(checkInNote.trim() || 'Requesting Guardian guidance session.');
      setCheckInNote('');
      setCheckInToast('Guardian check-in request recorded.');
      setTimeout(() => setCheckInToast(''), 3500);
    } catch (err) {
      setCheckInError(err?.message || 'Unable to submit Guardian request.');
    }
  };

  const handleVerificationSubmit = async (e) => {
    e.preventDefault();
    setVerifError('');
    setVerifToast('');

    if (!verifForm.fullLegalName.trim()) {
      setVerifError('Full legal name is required.');
      return;
    }

    setVerifLoading(true);
    try {
      await submitVerificationPackage({
        ...verifForm,
        file: verifFile,
      });
      setVerifFile(null);
      setVerifToast('Verification documents submitted for Verification Team review.');
      setTimeout(() => setVerifToast(''), 4500);
    } catch (err) {
      setVerifError(err?.message || 'Could not submit verification.');
    } finally {
      setVerifLoading(false);
    }
  };

  const stages = marriageJourney?.stages || [];

  return (
    <div className="dater-page">
      {!assignedGuardian ? (
        <section className="dater-card" style={{ padding: 'clamp(1.5rem, 4vw, 2.75rem)' }}>
          <div
            style={{
              maxWidth: 660,
              marginInline: 'auto',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1rem',
            }}
          >
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: '50%',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'var(--color-gold-tint)',
                border: '1px solid var(--color-border-gold)',
                color: 'var(--text-accent-gold)',
              }}
            >
              <ShieldCheck size={30} />
            </div>

            <span className="dater-badge dater-badge--muted">
              Status: Awaiting Active Engagement
            </span>
            <h2 style={{ fontSize: 'var(--text-dash-page)', fontWeight: 600 }}>No Guardian Assigned Yet</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body-sm)', lineHeight: 'var(--lh-body)' }}>
              In GetMeMarried, a dedicated Guardian is assigned only after both partners mutually
              activate <strong>GetMe Engage</strong>. Once active, your Guardian provides
              relationship counselling, expectation alignment, and milestone tracking.
            </p>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '0.5rem',
                marginBlock: '0.4rem',
              }}
            >
              <span className="dater-badge dater-badge--success">1. Match</span>
              <span>→</span>
              <span className="dater-badge dater-badge--gold">2. Activate GetMe Engage</span>
              <span>→</span>
              <span className="dater-badge dater-badge--muted">3. Guardian Assignment</span>
              <span>→</span>
              <span className="dater-badge dater-badge--muted">4. Verification</span>
            </div>

            <Button to="/dater/engage" variant="gold" icon={Gem}>
              Go to GetMe Engage
            </Button>
          </div>
        </section>
      ) : assignedGuardian.assignmentStatus === 'Pending Guardian Acceptance' ? (
        <section className="dater-card" style={{ padding: 'clamp(1.5rem, 4vw, 2.5rem)' }}>
          <div
            style={{
              maxWidth: 660,
              marginInline: 'auto',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.9rem',
            }}
          >
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: '50%',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'var(--color-gold-tint)',
                border: '1px solid var(--color-border-gold)',
                color: 'var(--text-accent-gold)',
              }}
            >
              <Clock size={28} />
            </div>
            <span className="dater-badge dater-badge--gold">
              Assignment {assignedGuardian.assignmentId} • Pending Guardian Acceptance
            </span>
            <h2 style={{ fontSize: 'var(--text-dash-page)', fontWeight: 600 }}>Guardian Assignment Sent</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body-sm)', lineHeight: 'var(--lh-body)' }}>
              Your GetMe Engage commitment for <strong>{assignedGuardian.coupleLabel}</strong> is active. An eligible platform Guardian has received your assignment request and will confirm acceptance shortly. Full Guardian contact details appear here once accepted.
            </p>
            <Button to="/dater/engage" variant="outline" size="sm" icon={ArrowRight}>
              Back to GetMe Engage
            </Button>
          </div>
        </section>
      ) : (
        <>
          <section className="dater-card">
            <div className="dater-card__header">
              <div>
                <h2 className="dater-card__title">
                  <ShieldCheck size={20} /> Your Assigned Guardian
                </h2>
                <p className="dater-card__subtitle">
                  Supporting {assignedGuardian.coupleLabel} during GetMe Engage
                </p>
              </div>
              <span className="dater-badge dater-badge--success">
                {assignedGuardian.assignmentStatus}
              </span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))',
                gap: '1.5rem',
                alignItems: 'center',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
                <img
                  src={assignedGuardian.photo || '/assets/images/profiles/guardian.jpg'}
                  alt={assignedGuardian.name}
                  style={{
                    width: 112,
                    height: 128,
                    borderRadius: '14px',
                    objectFit: 'cover',
                    objectPosition: 'center 20%',
                    border: '2px solid var(--color-champagne-gold)',
                    flexShrink: 0,
                  }}
                />
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.32rem' }}>
                  <span className="dater-badge dater-badge--gold" style={{ width: 'fit-content' }}>
                    ID: {assignedGuardian.id} • {assignedGuardian.assignmentId}
                  </span>
                  <h3 style={{ fontSize: 'var(--text-subheading)', fontWeight: 600 }}>{assignedGuardian.name}</h3>
                  <p style={{ fontSize: 'var(--text-body-sm)', color: 'var(--text-accent-gold)', fontWeight: 500 }}>
                    {assignedGuardian.title}
                  </p>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    {assignedGuardian.experience}
                  </p>
                </div>
              </div>

              <div
                style={{
                  padding: '1rem 1.15rem',
                  borderRadius: '12px',
                  backgroundColor: 'var(--bg-page)',
                  border: '1px solid var(--color-border-light)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.55rem',
                  fontSize: '0.86rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <Calendar size={15} style={{ color: 'var(--color-champagne-gold)' }} />
                  <span>
                    <strong>Assigned Date:</strong> {assignedGuardian.assignedDate}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <Mail size={15} style={{ color: 'var(--color-champagne-gold)' }} />
                  <span>{assignedGuardian.contactEmail}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <Phone size={15} style={{ color: 'var(--color-champagne-gold)' }} />
                  <span>{assignedGuardian.contactPhone}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <Languages size={15} style={{ color: 'var(--color-champagne-gold)' }} />
                  <span>{(assignedGuardian.languages || []).join(', ')}</span>
                </div>
              </div>
            </div>
          </section>

          <div className="dater-overview-grid">
            <section className="dater-card">
              <div className="dater-card__header">
                <h3 className="dater-card__title">Relationship Guidance &amp; Notes</h3>
              </div>
              <div className="dater-activity-list">
                {(assignedGuardian.guidanceFocus || []).map((focus) => (
                  <div key={focus} className="dater-activity-item">
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem' }}>
                      <CheckCircle2
                        size={17}
                        style={{ color: 'var(--color-champagne-gold)', marginTop: 2, flexShrink: 0 }}
                      />
                      <p style={{ color: 'var(--text-primary)', fontSize: '0.88rem' }}>{focus}</p>
                    </div>
                  </div>
                ))}
                {(assignedGuardian.notes || []).map((note, idx) => (
                  <div key={idx} className="dater-activity-item">
                    <div>
                      <h4>{note.authorName}</h4>
                      <p>{note.content}</p>
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={handleRequestCheckIn} style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <input
                  type="text"
                  value={checkInNote}
                  onChange={(e) => setCheckInNote(e.target.value)}
                  placeholder="Request counselling check-in or add question..."
                  style={{ flex: '1 1 220px', padding: '0.5rem 0.75rem', borderRadius: '8px', border: '1px solid var(--color-border-light)', backgroundColor: 'var(--bg-input)' }}
                />
                <Button type="submit" variant="gold" size="sm">
                  Request Check-In
                </Button>
              </form>
              {checkInToast && <div className="dater-toast" style={{ marginTop: '0.6rem' }}>{checkInToast}</div>}
              {checkInError && <p className="dater-error" style={{ marginTop: '0.6rem' }}>{checkInError}</p>}
            </section>

            <section className="dater-card">
              <div className="dater-card__header">
                <h3 className="dater-card__title">Assignment Progress &amp; Milestones</h3>
              </div>
              <div className="dater-activity-list">
                {(assignedGuardian.progressReport || []).map((row) => (
                  <div key={row.stage} className="dater-activity-item">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      {row.completed ? (
                        <CheckCircle2 size={17} style={{ color: 'var(--color-success)' }} />
                      ) : (
                        <Clock size={17} style={{ color: 'var(--color-champagne-gold)' }} />
                      )}
                      <h4 style={{ margin: 0 }}>{row.stage}</h4>
                    </div>
                    <span className={`dater-badge ${row.completed ? 'dater-badge--success' : 'dater-badge--gold'}`}>
                      {row.dateLabel || row.date || 'Scheduled'}
                    </span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: '1rem' }}>
                <Button to="/dater/engage" variant="outline" size="sm" icon={ArrowRight}>
                  Back to GetMe Engage
                </Button>
              </div>
            </section>
          </div>
        </>
      )}

      {/* Verification & Marriage Journey Section */}
      <div className="dater-overview-grid">
        <section className="dater-card">
          <div className="dater-card__header">
            <div>
              <h2 className="dater-card__title">
                <FileCheck2 size={19} /> Identity Verification
              </h2>
              <p className="dater-card__subtitle">
                Verification approvals are strictly reviewed by our authorized Verification Team.
              </p>
            </div>
            <span
              className={`dater-badge ${
                verification?.status === 'APPROVED'
                  ? 'dater-badge--success'
                  : verification?.status === 'REJECTED'
                    ? 'dater-badge--danger'
                    : 'dater-badge--gold'
              }`}
            >
              {verification?.status || 'NOT_SUBMITTED'}
            </span>
          </div>

          {verification?.status === 'APPROVED' ? (
            <div className="dater-toast" role="status">
              <CheckCircle2 size={17} />
              <span>Your identity verification has been approved by the Verification Team.</span>
            </div>
          ) : (
            <form onSubmit={handleVerificationSubmit} className="dater-form-grid">
              <div className="dater-field">
                <label htmlFor="verif-doc-type">Document Type *</label>
                <select
                  id="verif-doc-type"
                  value={verifForm.documentType}
                  onChange={(e) => setVerifForm((p) => ({ ...p, documentType: e.target.value }))}
                >
                  <option value="Passport">Passport</option>
                  <option value="Aadhaar">Aadhaar</option>
                  <option value="Driving License">Driving License</option>
                  <option value="National ID">National ID</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="dater-field">
                <label htmlFor="verif-doc-num">Document Number (Last 4 Stored)</label>
                <input
                  id="verif-doc-num"
                  type="text"
                  value={verifForm.documentNumber}
                  onChange={(e) => setVerifForm((p) => ({ ...p, documentNumber: e.target.value }))}
                  placeholder="Optional reference number"
                />
              </div>

              <div className="dater-field">
                <label htmlFor="verif-legal-name">Full Legal Name *</label>
                <input
                  id="verif-legal-name"
                  type="text"
                  value={verifForm.fullLegalName}
                  onChange={(e) => setVerifForm((p) => ({ ...p, fullLegalName: e.target.value }))}
                  placeholder="As shown on ID"
                />
              </div>

              <div className="dater-field">
                <label htmlFor="verif-city">City of Residence</label>
                <input
                  id="verif-city"
                  type="text"
                  value={verifForm.city}
                  onChange={(e) => setVerifForm((p) => ({ ...p, city: e.target.value }))}
                  placeholder="e.g., Mumbai"
                />
              </div>

              <div className="dater-field dater-field--full">
                <label htmlFor="verif-file">Upload Supporting ID Document (JPG, PNG, WebP, or PDF, max 5 MB)</label>
                <input
                  id="verif-file"
                  type="file"
                  accept="image/jpeg,image/png,image/webp,application/pdf"
                  onChange={(e) => setVerifFile(e.target.files?.[0] || null)}
                />
              </div>

              <div className="dater-field dater-field--full" style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <Button type="submit" variant="gold" size="sm" icon={Upload} loading={verifLoading}>
                  {verifLoading ? 'Submitting...' : 'Submit for Verification'}
                </Button>
                {verifToast && <span className="dater-toast">{verifToast}</span>}
                {verifError && <span className="dater-error">{verifError}</span>}
              </div>
            </form>
          )}
        </section>

        <section className="dater-card">
          <div className="dater-card__header">
            <h2 className="dater-card__title">
              <Sparkles size={19} /> Marriage Journey Milestones
            </h2>
          </div>

          <div className="dater-activity-list">
            {stages.map((s) => (
              <div key={s.key} className="dater-activity-item">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  {s.completed ? (
                    <CheckCircle2 size={16} style={{ color: 'var(--color-success)' }} />
                  ) : (
                    <Clock size={16} style={{ color: 'var(--color-champagne-gold)' }} />
                  )}
                  <h4 style={{ margin: 0 }}>
                    {s.step}. {s.title}
                  </h4>
                </div>
                <span className={`dater-badge ${s.completed ? 'dater-badge--success' : 'dater-badge--muted'}`}>
                  {s.completed ? 'Completed' : 'Upcoming'}
                </span>
              </div>
            ))}
          </div>

          {guardianHistory.length > 0 && (
            <div style={{ marginTop: '1rem' }}>
              <strong style={{ fontSize: '0.84rem', color: 'var(--text-heading)' }}>
                Guardian Assignment History ({guardianHistory.length})
              </strong>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
