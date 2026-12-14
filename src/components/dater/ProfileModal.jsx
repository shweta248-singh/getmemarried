import { useEffect, useState } from 'react';
import {
  X,
  MapPin,
  Briefcase,
  GraduationCap,
  Heart,
  BadgeCheck,
  Sparkles,
  Languages,
  Gem,
} from 'lucide-react';
import Button from '../ui/Button';
import { useDater } from '../../context/DaterContext';

export default function ProfileModal({ candidate, onClose }) {
  const { isLiked, isMatched, likeCandidate, sendEngagementRequest, engagements } = useDater();
  const [submitting, setSubmitting] = useState(false);
  const [actionMsg, setActionMsg] = useState('');
  const [actionErr, setActionErr] = useState('');

  useEffect(() => {
    if (!candidate) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [candidate, onClose]);

  if (!candidate) return null;

  const liked = isLiked(candidate.id);
  const matched = isMatched(candidate.id);
  const engageRequested =
    engagements.sent.some((e) => e.candidateId === candidate.id) ||
    engagements.active.some((e) => e.candidateId === candidate.id);

  return (
    <div
      className="dater-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-name"
      onClick={onClose}
    >
      <div className="dater-modal" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '1rem',
            marginBottom: '1.15rem',
          }}
        >
          <div>
            <span className="dater-badge dater-badge--gold" style={{ marginBottom: '0.45rem' }}>
              <Sparkles size={13} /> Compatibility Indicator: {candidate.compatibilityScore || 75}%
            </span>
            <h2 id="profile-modal-name" style={{ fontSize: 'var(--text-subheading)', fontWeight: 600 }}>
              {candidate.name}, {candidate.age}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile details"
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              border: '1px solid var(--color-border-light)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={18} />
          </button>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
            gap: '1.35rem',
          }}
        >
          <div>
            <img
              src={candidate.photo}
              alt={candidate.name}
              style={{
                width: '100%',
                aspectRatio: '4 / 5',
                objectFit: 'cover',
                objectPosition: 'center 20%',
                borderRadius: '14px',
                border: '1px solid var(--color-border-gold)',
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
              {candidate.isVerifiedDemo && (
                <span className="dater-badge dater-badge--success">
                  <BadgeCheck size={13} /> Verified Demo Profile
                </span>
              )}
              <span className="dater-badge dater-badge--muted">{candidate.maritalStatus}</span>
              <span className="dater-badge dater-badge--muted">{candidate.height}</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.88rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={15} style={{ color: 'var(--color-champagne-gold)' }} />
                <span>
                  {candidate.city}, {candidate.state}, {candidate.country}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Briefcase size={15} style={{ color: 'var(--color-champagne-gold)' }} />
                <span>{candidate.occupation}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <GraduationCap size={15} style={{ color: 'var(--color-champagne-gold)' }} />
                <span>{candidate.education}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Languages size={15} style={{ color: 'var(--color-champagne-gold)' }} />
                <span>{(candidate.languages || []).join(', ') || 'English'}</span>
              </div>
            </div>

            <div>
              <strong style={{ fontSize: '0.82rem', color: 'var(--text-heading)' }}>
                Background &amp; Intention
              </strong>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                {candidate.religion} ({candidate.denomination}) • {candidate.ethnicity} • Marriage:{' '}
                {candidate.marriageIntention}
              </p>
            </div>

            <div>
              <strong style={{ fontSize: '0.82rem', color: 'var(--text-heading)' }}>About</strong>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                {candidate.bio}
              </p>
            </div>

            <div>
              <strong style={{ fontSize: '0.82rem', color: 'var(--text-heading)' }}>Interests</strong>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.35rem' }}>
                {(candidate.interests || []).map((interest) => (
                  <span key={interest} className="dater-badge dater-badge--gold">
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            <div
              style={{
                padding: '0.7rem 0.85rem',
                borderRadius: '10px',
                backgroundColor: 'var(--bg-page)',
                border: '1px solid var(--color-border-light)',
                fontSize: '0.8rem',
                color: 'var(--text-secondary)',
              }}
            >
              <strong>Compatibility Highlights:</strong>{' '}
              {(candidate.compatibilityNotes || []).join(' • ')}
            </div>

            {actionMsg && (
              <p className="dater-pill dater-pill--success" style={{ margin: '0.1rem 0' }}>
                {actionMsg}
              </p>
            )}
            {actionErr && (
              <p className="dater-error" style={{ margin: '0.1rem 0' }}>
                {actionErr}
              </p>
            )}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginTop: '0.25rem' }}>
              {!matched ? (
                <Button
                  variant={liked ? 'outline' : 'gold'}
                  size="sm"
                  icon={Heart}
                  iconPosition="left"
                  disabled={liked || submitting}
                  onClick={async () => {
                    setSubmitting(true);
                    setActionErr('');
                    setActionMsg('');
                    try {
                      const res = await likeCandidate(candidate.id);
                      setActionMsg(
                        res?.matched
                          ? 'Mutual match unlocked! You can now chat or invite to GetMe Engage.'
                          : 'Like sent successfully.'
                      );
                    } catch (err) {
                      setActionErr(err?.message || 'Unable to send like right now.');
                    } finally {
                      setSubmitting(false);
                    }
                  }}
                >
                  {submitting ? 'Sending...' : liked ? 'Liked' : 'Like Profile'}
                </Button>
              ) : (
                <Button
                  variant={engageRequested ? 'outline' : 'gold'}
                  size="sm"
                  icon={Gem}
                  iconPosition="left"
                  disabled={engageRequested || submitting}
                  onClick={async () => {
                    setSubmitting(true);
                    setActionErr('');
                    setActionMsg('');
                    try {
                      await sendEngagementRequest(candidate.id);
                      setActionMsg('GetMe Engage invitation sent.');
                    } catch (err) {
                      setActionErr(err?.message || 'Unable to send invitation right now.');
                    } finally {
                      setSubmitting(false);
                    }
                  }}
                >
                  {submitting
                    ? 'Sending...'
                    : engageRequested
                    ? 'Engage Requested'
                    : 'Invite to GetMe Engage'}
                </Button>
              )}
              <Button variant="outline" size="sm" onClick={onClose}>
                Close
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
