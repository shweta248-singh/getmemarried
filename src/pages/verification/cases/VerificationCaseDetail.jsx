import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  MessageSquareMore,
  Flag,
  FolderCheck,
  Users,
  UserCheck,
  ShieldCheck,
  FileText,
  History,
  Activity,
} from 'lucide-react';
import Button from '../../../components/ui/Button';
import EmptyState from '../../../components/guardian/EmptyState';
import VerificationStatusBadge from '../components/VerificationStatusBadge';
import VerificationDecisionModal from '../components/VerificationDecisionModal';
import { useVerification } from '../context/VerificationContext';

export default function VerificationCaseDetail() {
  const { id } = useParams();
  const { cases, makeVerificationDecision, addCaseOfficerNote, walletSummary } = useVerification();

  const [pendingDecision, setPendingDecision] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [officerNoteDraft, setOfficerNoteDraft] = useState('');

  const caseItem = cases.find((c) => c.id === id);

  if (!caseItem) {
    return (
      <div className="gdn-page">
        <EmptyState
          icon={FolderCheck}
          title="Verification Case Not Found"
          message={`No verification case matched ID "${id}".`}
          action={
            <Button to="/verification/cases" variant="gold">
              Return to Verification Cases
            </Button>
          }
        />
      </div>
    );
  }

  const isFinalized = caseItem.status === 'Approved' || caseItem.status === 'Declined';

  const handleConfirmDecision = async (note) => {
    const result = await makeVerificationDecision({
      caseId: caseItem.id,
      decision: pendingDecision,
      note,
    });
    setPendingDecision(null);

    if (result?.ok) {
      setFeedback(
        result.shouldCreditCommission
          ? `Case ${caseItem.id} marked Approved! ₹${walletSummary.perCaseRate.toLocaleString('en-IN')} demo commission credited and Guardian notified.`
          : `Case ${caseItem.id} updated to ${pendingDecision}. History logged and Guardian notified.`
      );
      setTimeout(() => setFeedback(null), 5000);
    }
  };

  return (
    <div className="gdn-page">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.75rem',
        }}
      >
        <Link
          to="/verification/cases"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            fontSize: '0.88rem',
            fontWeight: 600,
            color: 'var(--text-heading)',
          }}
        >
          <ArrowLeft size={16} /> Back to Verification Cases
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span className="gdn-badge gdn-badge--gold">{caseItem.id}</span>
          <VerificationStatusBadge status={caseItem.status} />
        </div>
      </div>

      {feedback && (
        <div className="gdn-toast" role="status">
          <CheckCircle2 size={18} />
          <span>{feedback}</span>
        </div>
      )}

      {/* Decision Action Toolbar */}
      <section className="gdn-card">
        <div className="gdn-card__header" style={{ marginBottom: '0.75rem' }}>
          <div>
            <h2 className="gdn-card__title">
              <ShieldCheck size={19} /> Officer Verification Decision
            </h2>
            <p className="gdn-card__subtitle">
              {isFinalized
                ? `This case was finalized as ${caseItem.status} on ${caseItem.decisionDate}. Duplicate commission credits are blocked.`
                : 'Select one of the four actions below. A confirmation note/reason is strictly required.'}
            </p>
          </div>
          {caseItem.commissionCredited && (
            <span className="gdn-badge gdn-badge--success">Commission Credited</span>
          )}
        </div>

        <div className="vrf-decision-grid">
          <Button
            variant="gold"
            icon={CheckCircle2}
            iconPosition="left"
            disabled={isFinalized}
            onClick={() => setPendingDecision('Approved')}
          >
            Approve
          </Button>
          <Button
            variant="outline"
            icon={XCircle}
            iconPosition="left"
            disabled={isFinalized}
            onClick={() => setPendingDecision('Declined')}
          >
            Decline
          </Button>
          <Button
            variant="outline"
            icon={MessageSquareMore}
            iconPosition="left"
            disabled={isFinalized}
            onClick={() => setPendingDecision('More Information Required')}
          >
            Request More Info
          </Button>
          <Button
            variant="primary"
            icon={Flag}
            iconPosition="left"
            disabled={caseItem.status === 'Flagged'}
            onClick={() => setPendingDecision('Flagged')}
          >
            Flag Case
          </Button>
        </div>
      </section>

      {/* A. Case Information */}
      <section className="gdn-card">
        <div className="gdn-card__header">
          <h3 className="gdn-card__title">
            <FolderCheck size={19} /> A. Case Information
          </h3>
        </div>
        <div className="vrf-report-box">
          <div>
            <strong>Unique Case ID:</strong> {caseItem.id}
          </div>
          <div>
            <strong>Linked Assignment / Couple:</strong> {caseItem.assignmentId} ({caseItem.coupleId})
          </div>
          <div>
            <strong>Submission Date:</strong> {caseItem.submittedDate}
          </div>
          <div>
            <strong>Verification Status:</strong> <VerificationStatusBadge status={caseItem.status} />
          </div>
          <div>
            <strong>Assigned Verification Officer:</strong> {caseItem.assignedOfficer?.name} (
            {caseItem.assignedOfficer?.id})
          </div>
          <div>
            <strong>Last Updated Date:</strong> {caseItem.lastUpdatedDate}
          </div>
        </div>
      </section>

      {/* B & C. Couple Information & Dater Profiles */}
      <section className="gdn-split-grid">
        {[
          { label: 'Partner 1 Profile', data: caseItem.partnerA },
          { label: 'Partner 2 Profile', data: caseItem.partnerB },
        ].map(({ label, data }) => (
          <div key={label} className="gdn-card">
            <div className="gdn-card__header">
              <h3 className="gdn-card__title">
                <Users size={19} /> B &amp; C. {label}
              </h3>
              <VerificationStatusBadge
                status={
                  data?.accountStatus?.includes('Verified')
                    ? 'Verified'
                    : data?.accountStatus?.includes('Declined')
                      ? 'Declined'
                      : 'Normal'
                }
              />
            </div>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '0.85rem' }}>
              <img
                src={data?.photo}
                alt={data?.name}
                style={{ width: 68, height: 68, borderRadius: '50%', objectFit: 'cover' }}
              />
              <div>
                <h4 style={{ fontSize: '1.15rem' }}>{data?.name}</h4>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  Age {data?.age} • {data?.location}
                </p>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-accent-gold)', fontWeight: 600 }}>
                  {data?.accountStatus}
                </p>
              </div>
            </div>

            <div className="vrf-report-box">
              <div>
                <strong>Religion:</strong> {data?.religion}
              </div>
              <div>
                <strong>Occupation:</strong> {data?.occupation}
              </div>
              <div>
                <strong>Education:</strong> {data?.education}
              </div>
              <div>
                <strong>Match Date:</strong> {caseItem.matchDate}
              </div>
              <div>
                <strong>Engagement Date:</strong> {caseItem.engagementDate}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* D. Guardian Information */}
      <section className="gdn-card">
        <div className="gdn-card__header">
          <h3 className="gdn-card__title">
            <UserCheck size={19} /> D. Guardian Information
          </h3>
        </div>
        <div className="vrf-report-box">
          <div>
            <strong>Guardian Name:</strong> {caseItem.guardian?.name} ({caseItem.guardian?.id})
          </div>
          <div>
            <strong>Assignment Date:</strong> {caseItem.guardian?.assignedDate}
          </div>
          <div>
            <strong>Contact Email:</strong> {caseItem.guardian?.email}
          </div>
          <div>
            <strong>Contact Phone:</strong> {caseItem.guardian?.phone}
          </div>
          <div>
            <strong>Profile Background:</strong> {caseItem.guardian?.experience}
          </div>
        </div>
      </section>

      {/* E. Actual Submitted Guardian Report */}
      <section className="gdn-card">
        <div className="gdn-card__header">
          <div>
            <h3 className="gdn-card__title">
              <FileText size={19} /> E. Submitted Guardian Report ({caseItem.guardianReport?.id})
            </h3>
            <p className="gdn-card__subtitle">
              Verbatim progress assessment submitted from the Guardian Panel on{' '}
              {caseItem.guardianReport?.submittedDate}.
            </p>
          </div>
          <VerificationStatusBadge status={caseItem.guardianReport?.recommendation || 'Continue'} />
        </div>

        <div className="vrf-report-box" style={{ marginBottom: '0.9rem' }}>
          <div>
            <strong>Couple Contacted?:</strong> {caseItem.guardianReport?.contacted} (
            {caseItem.guardianReport?.contactMethod}, {caseItem.guardianReport?.contactDate})
          </div>
          <div>
            <strong>Both Parties Confirmed Relationship?:</strong>{' '}
            {caseItem.guardianReport?.relationshipConfirmed}
          </div>
          <div>
            <strong>Marriage Intention Confirmed?:</strong>{' '}
            {caseItem.guardianReport?.marriageIntentionConfirmed}
          </div>
          <div>
            <strong>Any Major Concern?:</strong> {caseItem.guardianReport?.concernsPresent}
          </div>
          <div>
            <strong>Counselling Required / Completed?:</strong>{' '}
            {caseItem.guardianReport?.counsellingRequired === 'Yes'
              ? 'Yes — In Progress / Completed'
              : 'Completed / No Additional Needed'}
          </div>
          <div>
            <strong>Guardian Recommendation:</strong> {caseItem.guardianReport?.recommendation}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', fontSize: '0.88rem' }}>
          <div>
            <strong>Guardian Observations &amp; Comments:</strong>
            <p style={{ color: 'var(--text-secondary)', marginTop: 2 }}>
              {caseItem.guardianReport?.observations || '—'}
            </p>
          </div>
          {caseItem.guardianReport?.counsellingDetails && (
            <div>
              <strong>Counselling Notes:</strong>
              <p style={{ color: 'var(--text-secondary)', marginTop: 2 }}>
                {caseItem.guardianReport.counsellingDetails}
              </p>
            </div>
          )}
          <div>
            <strong>Concerns &amp; Risks Noted:</strong>
            <p style={{ color: 'var(--text-secondary)', marginTop: 2 }}>
              {caseItem.guardianReport?.concernsRisks || 'None reported.'}
            </p>
          </div>
          <div>
            <strong>Recommendations Summary:</strong>
            <p style={{ color: 'var(--text-secondary)', marginTop: 2 }}>
              {caseItem.guardianReport?.recommendationsText || '—'}
            </p>
          </div>
          {caseItem.guardianReport?.additionalNotes && (
            <div>
              <strong>Additional Notes:</strong>
              <p style={{ color: 'var(--text-secondary)', marginTop: 2 }}>
                {caseItem.guardianReport.additionalNotes}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* F. Verification History & G. Activity Timeline */}
      <section className="gdn-split-grid">
        <div className="gdn-card">
          <div className="gdn-card__header">
            <h3 className="gdn-card__title">
              <History size={19} /> F. Verification History
            </h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            {(caseItem.verificationHistory || []).map((entry) => (
              <div
                key={entry.id}
                style={{
                  padding: '0.75rem 0.9rem',
                  borderRadius: '10px',
                  backgroundColor: 'var(--bg-page)',
                  border: '1px solid var(--color-border-light)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '0.4rem',
                    marginBottom: '0.25rem',
                  }}
                >
                  <strong style={{ fontSize: '0.88rem' }}>{entry.action}</strong>
                  <VerificationStatusBadge status={entry.status} />
                </div>
                <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>{entry.note}</p>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  {entry.officer} • {entry.date}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="gdn-card">
          <div className="gdn-card__header">
            <h3 className="gdn-card__title">
              <Activity size={19} /> G. Activity Timeline
            </h3>
          </div>
          <div className="gdn-timeline">
            {(caseItem.activityTimeline || []).map((step) => (
              <div key={step.id} className="gdn-timeline__item">
                <span className="gdn-timeline__dot gdn-timeline__dot--done" />
                <div className="gdn-timeline__body">
                  <h4>{step.title}</h4>
                  <p>
                    {step.detail} • {step.date}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* H. Verification Officer Notes */}
      <section className="gdn-card">
        <div className="gdn-card__header">
          <h3 className="gdn-card__title">
            <FileText size={19} /> H. Officer Notes ({(caseItem.officerNotes || []).length})
          </h3>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (officerNoteDraft.trim().length < 4) return;
            addCaseOfficerNote(caseItem.id, officerNoteDraft);
            setOfficerNoteDraft('');
            setFeedback('Verification Officer audit note recorded.');
            setTimeout(() => setFeedback(null), 3500);
          }}
          style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '0.85rem' }}
        >
          <input
            type="text"
            value={officerNoteDraft}
            onChange={(e) => setOfficerNoteDraft(e.target.value)}
            placeholder="Record verification officer observations or document check notes..."
            style={{
              flex: '1 1 240px',
              padding: '0.55rem 0.85rem',
              borderRadius: '8px',
              border: '1px solid var(--color-border-light)',
              backgroundColor: 'var(--bg-input)',
            }}
          />
          <Button type="submit" variant="gold" size="sm">
            Save Officer Note
          </Button>
        </form>
        {(caseItem.officerNotes || []).length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {caseItem.officerNotes.map((n) => (
              <div
                key={n.id}
                style={{
                  padding: '0.7rem 0.9rem',
                  borderRadius: '8px',
                  backgroundColor: 'var(--bg-page)',
                  border: '1px solid var(--color-border-light)',
                  fontSize: '0.85rem',
                }}
              >
                <p style={{ color: 'var(--text-primary)' }}>{n.text}</p>
                <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                  {n.officer} • {n.date}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      <VerificationDecisionModal
        open={Boolean(pendingDecision)}
        decision={pendingDecision}
        caseItem={caseItem}
        onConfirm={handleConfirmDecision}
        onCancel={() => setPendingDecision(null)}
      />
    </div>
  );
}
