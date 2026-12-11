import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Eye,
  Heart,
  HeartHandshake,
  MessageSquare,
  UserCheck,
  Compass,
  Gem,
  ShieldCheck,
  MapPin,
  Briefcase,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import Button from '../../components/ui/Button';
import ProfileModal from '../../components/dater/ProfileModal';
import { useDater } from '../../context/DaterContext';
import { useLanguage } from '../../context/LanguageContext';

export default function Dashboard() {
  const { t } = useLanguage();
  const dash = t.panels.dater.dashboard;
  const {
    dashboardStats,
    profile,
    primaryPhoto,
    profileCompletion,
    receivedLikes,
    matches,
    unreadMessagesCount,
    candidates,
    blockedUsers,
    recentActivity,
    activeEngagement,
    assignedGuardian,
    verification,
    isLiked,
    isMatched,
    likeCandidate,
  } = useDater();

  const [selectedCandidate, setSelectedCandidate] = useState(null);

  const recommended = candidates
    .filter((c) => !blockedUsers.some((b) => b.id === c.id))
    .slice(0, 3);

  const stats = [
    { label: dash.stats.completion, value: `${profileCompletion}%`, icon: UserCheck },
    { label: dash.stats.views, value: dashboardStats?.profileViews ?? profile.profileViews ?? 0, icon: Eye },
    { label: dash.stats.receivedLikes, value: dashboardStats?.likesReceived ?? receivedLikes.length, icon: Heart },
    { label: dash.stats.matches, value: dashboardStats?.totalMatches ?? matches.length, icon: HeartHandshake },
    { label: dash.stats.unreadMessages, value: dashboardStats?.unreadMessages ?? unreadMessagesCount, icon: MessageSquare },
  ];

  const locationSummary = [profile.city, profile.country].filter(Boolean).join(', ');
  const profileSubline =
    [profile.occupation, locationSummary].filter(Boolean).join(' • ') ||
    'Add your occupation and city in My Profile';

  const nextSequentialStep =
    profileCompletion < 70
      ? { to: '/dater/profile', label: 'Step 1: Complete My Profile' }
      : (matches.length === 0)
        ? { to: '/dater/discover', label: 'Step 3: Discover & Like Partners' }
        : !activeEngagement
          ? { to: '/dater/engage', label: 'Step 5: Review GetMe Engage' }
          : !assignedGuardian
            ? { to: '/dater/guardian', label: 'Step 6: Check Guardian Assignment' }
            : verification?.status !== 'APPROVED'
              ? { to: '/dater/guardian', label: 'Step 7: Complete Verification' }
              : { to: '/dater/messages', label: 'Continue Conversations' };

  return (
    <div className="dater-page">
      {/* Welcome Banner */}
      <section className="dater-welcome">
        <div>
          <h2>{dash.welcomePrefix} {profile.firstName}!</h2>
          <p>{dash.welcomeSub}</p>
        </div>
        <div className="dater-welcome__actions">
          <Button to="/dater/discover" variant="gold" icon={Compass}>
            {dash.discoverCta}
          </Button>
          <Button to="/dater/profile" variant="outline-light">
            {dash.editProfileCta}
          </Button>
        </div>
      </section>

      {/* Dashboard Statistics */}
      <section className="dater-stats-grid" aria-label="Dashboard Statistics">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="dater-stat-card">
              <div className="dater-stat-card__icon" aria-hidden="true">
                <Icon size={20} />
              </div>
              <div>
                <div className="dater-stat-card__value">{item.value}</div>
                <div className="dater-stat-card__label">{item.label}</div>
              </div>
            </div>
          );
        })}
      </section>

      {/* A. Profile Completion & D. Quick Actions */}
      <section className="dater-overview-grid">
        <div className="dater-card">
          <div className="dater-card__header">
            <h3 className="dater-card__title">
              <UserCheck size={19} /> {dash.completionCardTitle}
            </h3>
            <span className="dater-badge dater-badge--gold">{profileCompletion}% Complete</span>
          </div>

          <div className="dater-completion-box">
            <div className="dater-completion-head">
              <img
                src={primaryPhoto}
                alt={`${profile.firstName} ${profile.lastName}`}
                className="dater-completion-avatar"
              />
              <div>
                <strong style={{ fontSize: '1.05rem', color: 'var(--text-heading)' }}>
                  {profile.firstName} {profile.lastName}
                </strong>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  {profileSubline}
                </p>
              </div>
            </div>

            <div
              className="dater-progress-bar"
              role="progressbar"
              aria-valuenow={profileCompletion}
              aria-valuemin="0"
              aria-valuemax="100"
            >
              <div
                className="dater-progress-bar__fill"
                style={{ width: `${profileCompletion}%` }}
              />
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.75rem',
              }}
            >
              <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                {profileCompletion === 100
                  ? 'All essential profile sections and primary photo are complete.'
                  : 'Add more bio details, photos, or preferences to strengthen matches.'}
              </p>
              <Button to="/dater/profile" variant="primary" size="sm" icon={ArrowRight}>
                {dash.completeProfileBtn}
              </Button>
            </div>
          </div>
        </div>

        <div className="dater-card">
          <div className="dater-card__header">
            <h3 className="dater-card__title">
              <Sparkles size={19} /> {dash.quickActionsTitle}
            </h3>
          </div>
          <div className="dater-quick-actions">
            <Link to="/dater/profile" className="dater-quick-btn">
              <UserCheck size={19} />
              <span>{dash.quickActions.completeProfile}</span>
            </Link>
            <Link to="/dater/discover" className="dater-quick-btn">
              <Compass size={19} />
              <span>{dash.quickActions.discoverPartners}</span>
            </Link>
            <Link to="/dater/matches" className="dater-quick-btn">
              <HeartHandshake size={19} />
              <span>{dash.quickActions.viewMatches} ({matches.length})</span>
            </Link>
            <Link to="/dater/messages" className="dater-quick-btn">
              <MessageSquare size={19} />
              <span>{dash.quickActions.checkMessages} ({unreadMessagesCount})</span>
            </Link>
          </div>
        </div>
      </section>

      {/* B. Recommended Profiles */}
      <section className="dater-card">
        <div className="dater-card__header">
          <div>
            <h3 className="dater-card__title">
              <Heart size={19} /> {dash.recommendedTitle}
            </h3>
            <p className="dater-card__subtitle">
              Verified profiles aligned with your saved partner preferences and marriage goals.
            </p>
          </div>
          <Button to="/dater/discover" variant="outline" size="sm" icon={ArrowRight}>
            Explore All
          </Button>
        </div>

        <div className="dater-profiles-grid">
          {recommended.map((candidate) => {
            const liked = isLiked(candidate.id);
            const matched = isMatched(candidate.id);
            return (
              <article key={candidate.id} className="dater-profile-card">
                <div className="dater-profile-card__media">
                  <img
                    src={candidate.photo}
                    alt={candidate.name}
                    className="dater-profile-card__img"
                    loading="lazy"
                  />
                  <span className="dater-profile-card__compat">
                    {candidate.compatibilityScore}% Match
                  </span>
                </div>
                <div className="dater-profile-card__body">
                  <h4 className="dater-profile-card__name">
                    {candidate.name}, {candidate.age}
                  </h4>
                  <div className="dater-profile-card__meta">
                    <span>
                      <MapPin size={13} /> {candidate.city}
                    </span>
                    <span>• {candidate.religion}</span>
                    <span>
                      <Briefcase size={13} /> {candidate.occupation}
                    </span>
                  </div>
                  <p className="dater-profile-card__bio">{candidate.bio}</p>
                  <div className="dater-profile-card__actions">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedCandidate(candidate)}
                    >
                      View Profile
                    </Button>
                    <Button
                      variant={matched ? 'outline' : liked ? 'outline' : 'gold'}
                      size="sm"
                      icon={Heart}
                      iconPosition="left"
                      disabled={liked || matched}
                      onClick={() => likeCandidate(candidate.id)}
                    >
                      {matched ? 'Matched' : liked ? 'Liked' : 'Like'}
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* C. Recent Activity & E. Upcoming Journey / Engagement Status */}
      <section className="dater-overview-grid">
        <div className="dater-card">
          <div className="dater-card__header">
            <h3 className="dater-card__title">{dash.recentActivityTitle}</h3>
            <Link
              to="/dater/notifications"
              style={{ fontSize: '0.82rem', color: 'var(--text-accent-gold)', fontWeight: 600 }}
            >
              {t.panels.common.viewAll}
            </Link>
          </div>
          <div className="dater-activity-list">
            {recentActivity.slice(0, 4).map((act) => (
              <div key={act.id} className="dater-activity-item">
                <div>
                  <h4>{act.title}</h4>
                  <p>{act.detail}</p>
                </div>
                <span>{act.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="dater-card">
          <div className="dater-card__header">
            <h3 className="dater-card__title">
              <Gem size={19} /> {dash.engagementCardTitle}
            </h3>
            <span className="dater-badge dater-badge--gold">
              {activeEngagement
                ? 'GetMe Engage Active • Guardian Assigned'
                : matches.length > 0
                  ? 'Communicate • Ready for GetMe Engage'
                  : 'Discover • Building Connections'}
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {[
                { label: 'Profile', done: profileCompletion >= 70 },
                { label: 'Match', done: matches.length > 0 },
                { label: 'GetMe Engage', done: Boolean(activeEngagement) },
                { label: 'Guardian', done: Boolean(assignedGuardian) },
                { label: 'Verification', done: verification?.status === 'APPROVED' },
              ].map((step) => (
                <span
                  key={step.label}
                  className={`dater-badge ${step.done ? 'dater-badge--success' : 'dater-badge--muted'}`}
                >
                  {step.done && <CheckCircle2 size={12} />} {step.label}
                </span>
              ))}
            </div>

            <div>
              <Button to={nextSequentialStep.to} variant="gold" size="sm" icon={ArrowRight}>
                {nextSequentialStep.label}
              </Button>
            </div>

            {assignedGuardian ? (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.9rem',
                  padding: '0.9rem',
                  borderRadius: '12px',
                  backgroundColor: 'var(--bg-page)',
                  border: '1px solid var(--color-border-gold)',
                }}
              >
                <img
                  src={assignedGuardian.photo}
                  alt={assignedGuardian.name}
                  style={{
                    width: 54,
                    height: 54,
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '2px solid var(--color-champagne-gold)',
                  }}
                />
                <div style={{ flex: 1 }}>
                  <strong style={{ display: 'block', color: 'var(--text-heading)' }}>
                    {assignedGuardian.name} ({assignedGuardian.id})
                  </strong>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    {assignedGuardian.assignmentStatus}
                  </span>
                </div>
                <Button to="/dater/guardian" variant="primary" size="sm">
                  View Guardian
                </Button>
              </div>
            ) : (
              <div
                style={{
                  padding: '0.95rem',
                  borderRadius: '12px',
                  backgroundColor: 'var(--bg-page)',
                  border: '1px solid var(--color-border-light)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.65rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <ShieldCheck size={18} style={{ color: 'var(--color-champagne-gold)' }} />
                  <strong style={{ fontSize: '0.92rem' }}>No Guardian Assigned Yet</strong>
                </div>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  A dedicated Guardian is assigned automatically once both partners accept an
                  invitation in <strong>GetMe Engage</strong>.
                </p>
                <div>
                  <Button to="/dater/engage" variant="gold" size="sm" icon={ArrowRight}>
                    Review GetMe Engage
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <ProfileModal
        candidate={selectedCandidate}
        onClose={() => setSelectedCandidate(null)}
      />
    </div>
  );
}
