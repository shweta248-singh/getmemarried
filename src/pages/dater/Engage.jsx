import { useState } from 'react';
import {
  Gem,
  CheckCircle2,
  XCircle,
  Clock,
  ShieldCheck,
  ArrowRight,
  Calendar,
  History,
  Send,
} from 'lucide-react';
import Button from '../../components/ui/Button';
import ConfirmDialog from '../../components/dater/ConfirmDialog';
import { useDater } from '../../context/DaterContext';

export default function Engage() {
  const {
    engagements,
    getCandidateById,
    respondEngagementRequest,
    cancelEngagementRequest,
  } = useDater();

  const [declineTarget, setDeclineTarget] = useState(null);
  const [actionError, setActionError] = useState('');

  const hasActive = engagements.active.length > 0;

  return (
    <div className="dater-page">
      {actionError && <p className="dater-error">{actionError}</p>}
      {/* Celebratory Active Engagement Banner + Visual Journey */}
      {hasActive && (
        <section
          className="dater-card"
          style={{
            background: 'linear-gradient(135deg, var(--color-deep-green) 0%, var(--color-deep-green-dark) 100%)',
            borderColor: 'var(--color-champagne-gold)',
            color: 'var(--color-ivory)',
          }}
          role="status"
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <CheckCircle2 size={24} style={{ color: 'var(--color-champagne-gold-light)' }} />
              <h2 style={{ color: 'var(--color-white)', fontSize: '1.5rem' }}>
                Your engagement is now active.
              </h2>
            </div>
            <p style={{ color: 'rgba(247, 243, 237, 0.86)', fontSize: '0.94rem' }}>
              Both partners have accepted GetMe Engage. Your journey now progresses to{' '}
              <strong>Guardian Assignment</strong> for structured relationship counselling and
              verification readiness.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
              <span className="dater-badge dater-badge--success">1. Mutual Match</span>
              <span>→</span>
              <span className="dater-badge dater-badge--success">2. GetMe Engage Active</span>
              <span>→</span>
              <span className="dater-badge dater-badge--gold">3. Guardian Assignment (Next Stage)</span>
              <span>→</span>
              <span className="dater-badge dater-badge--muted">4. Verification</span>
              <span>→</span>
              <span className="dater-badge dater-badge--muted">5. Marriage Journey</span>
            </div>

            <div>
              <Button to="/dater/guardian" variant="gold" size="sm" icon={ArrowRight}>
                Open My Guardian
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Active Engagements */}
      <section className="dater-card">
        <div className="dater-card__header">
          <div>
            <h2 className="dater-card__title">
              <Gem size={19} /> Active Engagements ({engagements.active.length})
            </h2>
          </div>
          <span className="dater-badge dater-badge--gold">Stage 07 • GetMe Engage</span>
        </div>

        {engagements.active.length === 0 ? (
          <div
            style={{
              padding: '1rem',
              borderRadius: '10px',
              backgroundColor: 'var(--bg-page)',
              border: '1px solid var(--color-border-light)',
              fontSize: '0.9rem',
              color: 'var(--text-secondary)',
            }}
          >
            No active engagement yet. Accept a received request below (or invite a match) to
            activate GetMe Engage and unlock Guardian Assignment.
          </div>
        ) : (
          <div className="dater-profiles-grid">
            {engagements.active.map((item) => {
              const cand = getCandidateById(item.candidateId);
              if (!cand) return null;
              return (
                <article key={item.id} className="dater-profile-card">
                  <div className="dater-profile-card__media">
                    <img src={cand.photo} alt={cand.name} className="dater-profile-card__img" />
                    <span className="dater-profile-card__compat">{item.status}</span>
                  </div>
                  <div className="dater-profile-card__body">
                    <h3 className="dater-profile-card__name">
                      {cand.name}, {cand.age}
                    </h3>
                    <div className="dater-profile-card__meta">
                      <span>
                        <Calendar size={13} /> Activated {item.activatedDate}
                      </span>
                    </div>
                    <p className="dater-profile-card__bio">
                      Next stage: Dedicated Guardian guidance &amp; Verification readiness.
                    </p>
                    <div className="dater-profile-card__actions">
                      <Button to="/dater/guardian" variant="primary" size="sm" icon={ShieldCheck} iconPosition="left">
                        View Assigned Guardian
                      </Button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Received Engagement Requests */}
      <section className="dater-card">
        <div className="dater-card__header">
          <h2 className="dater-card__title">
            Received Engagement Requests ({engagements.received.length})
          </h2>
        </div>

        {engagements.received.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            No pending engagement invitations received.
          </p>
        ) : (
          <div className="dater-activity-list">
            {engagements.received.map((req) => {
              const cand = getCandidateById(req.candidateId);
              if (!cand) return null;
              return (
                <div
                  key={req.id}
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    padding: '1rem',
                    borderRadius: '12px',
                    backgroundColor: 'var(--bg-page)',
                    border: '1px solid var(--color-border-gold)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: '1 1 200px', minWidth: 0 }}>
                    <img
                      src={cand.photo}
                      alt={cand.name}
                      style={{
                        width: 64,
                        height: 64,
                        borderRadius: '12px',
                        objectFit: 'cover',
                        objectPosition: 'center 20%',
                      }}
                    />
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <strong style={{ fontSize: '1.05rem', color: 'var(--text-heading)' }}>
                          {cand.name}
                        </strong>
                        <span className="dater-badge dater-badge--gold">{req.status}</span>
                      </div>
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        Requested on {req.requestDate}
                      </span>
                      <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                        {req.message}
                      </p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <Button
                      variant="gold"
                      size="sm"
                      icon={CheckCircle2}
                      iconPosition="left"
                      onClick={() => respondEngagementRequest(req.id, 'accept')}
                    >
                      Accept
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      icon={Clock}
                      iconPosition="left"
                      onClick={() => respondEngagementRequest(req.id, 'later')}
                    >
                      Consider Later
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      icon={XCircle}
                      iconPosition="left"
                      onClick={() => setDeclineTarget({ req, cand })}
                    >
                      Decline
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Sent Engagement Requests */}
      <section className="dater-card">
        <div className="dater-card__header">
          <h2 className="dater-card__title">
            <Send size={18} /> Sent Engagement Requests ({engagements.sent.length})
          </h2>
        </div>

        {engagements.sent.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            No sent engagement requests right now. Invite a mutual match from Matches!
          </p>
        ) : (
          <div className="dater-activity-list">
            {engagements.sent.map((req) => {
              const cand = getCandidateById(req.candidateId);
              if (!cand) return null;
              return (
                <div
                  key={req.id}
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    padding: '1rem',
                    borderRadius: '12px',
                    backgroundColor: 'var(--bg-page)',
                    border: '1px solid var(--color-border-light)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <img
                      src={cand.photo}
                      alt={cand.name}
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: '12px',
                        objectFit: 'cover',
                        objectPosition: 'center 20%',
                      }}
                    />
                    <div>
                      <strong style={{ color: 'var(--text-heading)' }}>{cand.name}</strong>
                      <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                        Sent on {req.requestDate} • {req.message}
                      </p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <span className="dater-badge dater-badge--muted">{req.status}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      icon={XCircle}
                      iconPosition="left"
                      onClick={async () => {
                        setActionError('');
                        try {
                          await cancelEngagementRequest(req.id);
                        } catch (err) {
                          setActionError(err?.message || 'Unable to cancel request.');
                        }
                      }}
                    >
                      Cancel Request
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Engagement History */}
      <section className="dater-card">
        <div className="dater-card__header">
          <h2 className="dater-card__title">
            <History size={18} /> Engagement History ({engagements.history.length})
          </h2>
        </div>

        <div className="dater-activity-list">
          {engagements.history.map((item) => (
            <div key={item.id} className="dater-activity-item">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <img
                  src={item.photo}
                  alt={item.candidateName}
                  style={{ width: 46, height: 46, borderRadius: '10px', objectFit: 'cover' }}
                />
                <div>
                  <h4>{item.candidateName}</h4>
                  <p>
                    {item.outcome} — {item.notes}
                  </p>
                </div>
              </div>
              <span>{item.date}</span>
            </div>
          ))}
        </div>
      </section>

      <ConfirmDialog
        open={Boolean(declineTarget)}
        title="Decline Engagement Request?"
        message={`Politely decline the GetMe Engage request from ${declineTarget?.cand?.name}? This will move it to your Engagement History.`}
        confirmLabel="Decline Request"
        variant="danger"
        onConfirm={() => {
          if (declineTarget) respondEngagementRequest(declineTarget.req.id, 'decline');
          setDeclineTarget(null);
        }}
        onCancel={() => setDeclineTarget(null)}
      />
    </div>
  );
}
