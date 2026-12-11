import { useEffect, useState } from 'react';
import {
  Compass,
  Heart,
  X,
  Eye,
  MapPin,
  Briefcase,
  BadgeCheck,
  RotateCcw,
  Sparkles,
  Filter,
} from 'lucide-react';
import Button from '../../components/ui/Button';
import ProfileModal from '../../components/dater/ProfileModal';
import { useDater } from '../../context/DaterContext';

const INITIAL_FILTERS = {
  maxAge: '40',
  location: '',
  religion: '',
  education: '',
  occupation: '',
  maritalStatus: '',
  sortBy: 'compatibility',
  strictPreferences: false,
};

export default function Discover() {
  const {
    candidates,
    discoverPagination,
    passedCount,
    globalSearchQuery,
    setGlobalSearchQuery,
    isLiked,
    isMatched,
    fetchDiscoverProfiles,
    viewCandidateProfile,
    likeCandidate,
    passCandidate,
    restorePassedCandidates,
  } = useDater();

  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [matchBanner, setMatchBanner] = useState(null);
  const [actionError, setActionError] = useState('');

  useEffect(() => {
    let active = true;
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        await fetchDiscoverProfiles({
          page,
          limit: 12,
          q: globalSearchQuery.trim() || undefined,
          maxAge: filters.maxAge || undefined,
          location: filters.location.trim() || undefined,
          religion: filters.religion || undefined,
          education: filters.education.trim() || undefined,
          occupation: filters.occupation.trim() || undefined,
          maritalStatus: filters.maritalStatus || undefined,
          sortBy: filters.sortBy || 'compatibility',
          strictPreferences: filters.strictPreferences ? 'true' : undefined,
        });
      } catch (err) {
        if (active) setActionError(err?.message || 'Unable to load discovery profiles.');
      } finally {
        if (active) setLoading(false);
      }
    }, 220);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [filters, globalSearchQuery, page, fetchDiscoverProfiles]);

  const handleLike = async (candidate) => {
    setActionError('');
    try {
      const res = await likeCandidate(candidate.id);
      if (res?.matched) {
        setMatchBanner(candidate.name);
        setTimeout(() => setMatchBanner(null), 5000);
      }
    } catch (err) {
      setActionError(err?.message || 'Could not send like.');
    }
  };

  const handlePass = async (candidateId) => {
    setActionError('');
    try {
      await passCandidate(candidateId);
    } catch (err) {
      setActionError(err?.message || 'Could not pass profile.');
    }
  };

  const handleOpenProfile = async (candidate) => {
    setSelectedCandidate(candidate);
    try {
      const freshDetail = await viewCandidateProfile(candidate.id);
      if (freshDetail) setSelectedCandidate(freshDetail);
    } catch {
      // Keep card preview if detail refresh fails
    }
  };

  const resetAllFilters = async () => {
    setFilters(INITIAL_FILTERS);
    setGlobalSearchQuery('');
    setPage(1);
    await restorePassedCandidates();
  };

  return (
    <div className="dater-page">
      <section className="dater-card">
        <div className="dater-card__header">
          <div>
            <h2 className="dater-card__title">
              <Filter size={19} /> Discover Compatible Partners
            </h2>
            <p className="dater-card__subtitle">
              Verified active members matched against your saved partner preferences and filters.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {passedCount > 0 && (
              <Button variant="ghost" size="sm" onClick={restorePassedCandidates}>
                Restore Passed ({passedCount})
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              icon={RotateCcw}
              iconPosition="left"
              onClick={resetAllFilters}
            >
              Reset Filters
            </Button>
          </div>
        </div>

        <div className="dater-form-grid dater-form-grid--3">
          <div className="dater-field">
            <label htmlFor="disc-age">Max Age ({filters.maxAge} yrs)</label>
            <input
              id="disc-age"
              type="range"
              min="20"
              max="55"
              value={filters.maxAge}
              onChange={(e) => {
                setFilters((p) => ({ ...p, maxAge: e.target.value }));
                setPage(1);
              }}
            />
          </div>

          <div className="dater-field">
            <label htmlFor="disc-location">Location (City / State)</label>
            <input
              id="disc-location"
              type="text"
              value={filters.location}
              onChange={(e) => {
                setFilters((p) => ({ ...p, location: e.target.value }));
                setPage(1);
              }}
              placeholder="e.g., Mumbai, Pune, Gujarat"
            />
          </div>

          <div className="dater-field">
            <label htmlFor="disc-religion">Religion</label>
            <select
              id="disc-religion"
              value={filters.religion}
              onChange={(e) => {
                setFilters((p) => ({ ...p, religion: e.target.value }));
                setPage(1);
              }}
            >
              <option value="">All Religions</option>
              <option value="Hindu">Hindu</option>
              <option value="Jain">Jain</option>
              <option value="Sikh">Sikh</option>
              <option value="Christian">Christian</option>
              <option value="Muslim">Muslim</option>
            </select>
          </div>

          <div className="dater-field">
            <label htmlFor="disc-education">Education</label>
            <input
              id="disc-education"
              type="text"
              value={filters.education}
              onChange={(e) => {
                setFilters((p) => ({ ...p, education: e.target.value }));
                setPage(1);
              }}
              placeholder="e.g., MBA, MD, LL.M"
            />
          </div>

          <div className="dater-field">
            <label htmlFor="disc-occupation">Occupation</label>
            <input
              id="disc-occupation"
              type="text"
              value={filters.occupation}
              onChange={(e) => {
                setFilters((p) => ({ ...p, occupation: e.target.value }));
                setPage(1);
              }}
              placeholder="e.g., Architect, Physician"
            />
          </div>

          <div className="dater-field">
            <label htmlFor="disc-marital">Marital Status &amp; Sort</label>
            <div style={{ display: 'flex', gap: '0.45rem' }}>
              <select
                id="disc-marital"
                value={filters.maritalStatus}
                onChange={(e) => {
                  setFilters((p) => ({ ...p, maritalStatus: e.target.value }));
                  setPage(1);
                }}
              >
                <option value="">All Statuses</option>
                <option value="Never Married">Never Married</option>
                <option value="Divorced">Divorced</option>
                <option value="Widowed">Widowed</option>
              </select>
              <select
                aria-label="Sort profiles"
                value={filters.sortBy}
                onChange={(e) => {
                  setFilters((p) => ({ ...p, sortBy: e.target.value }));
                  setPage(1);
                }}
              >
                <option value="compatibility">Best Match</option>
                <option value="newest">Newest</option>
                <option value="age-asc">Age ↑</option>
              </select>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
          <input
            id="disc-strict-prefs"
            type="checkbox"
            checked={Boolean(filters.strictPreferences)}
            onChange={(e) => {
              setFilters((p) => ({ ...p, strictPreferences: e.target.checked }));
              setPage(1);
            }}
          />
          <label
            htmlFor="disc-strict-prefs"
            style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', cursor: 'pointer' }}
          >
            Enforce my saved Partner Preferences strictly (religion, marital status &amp; age range)
          </label>
        </div>
      </section>

      {actionError && <p className="dater-error">{actionError}</p>}

      {matchBanner && (
        <div className="dater-toast" role="status">
          <Sparkles size={18} />
          <span>
            Mutual Match unlocked with <strong>{matchBanner}</strong>! Visit Matches or Messages to
            connect.
          </span>
        </div>
      )}

      {loading && candidates.length === 0 ? (
        <section className="dater-card" style={{ textAlign: 'center', padding: '2.5rem' }}>
          <p style={{ color: 'var(--text-secondary)' }}>Loading compatible profiles...</p>
        </section>
      ) : candidates.length === 0 ? (
        <section className="dater-card" style={{ textAlign: 'center', padding: '2.5rem' }}>
          <Compass
            size={32}
            style={{ color: 'var(--color-champagne-gold)', marginInline: 'auto', marginBottom: '0.6rem' }}
          />
          <h3>No Profiles Match Current Filters</h3>
          <p style={{ color: 'var(--text-secondary)', margin: '0.4rem 0 1rem' }}>
            Try widening your age, location, or occupation filters to see more members.
          </p>
          <Button variant="gold" size="sm" onClick={resetAllFilters}>
            Clear Filters
          </Button>
        </section>
      ) : (
        <>
          <section className="dater-profiles-grid" aria-label="Discovery Profiles">
            {candidates.map((candidate) => {
              const liked = isLiked(candidate.id) || candidate.isLiked;
              const matched = isMatched(candidate.id) || candidate.isMatched;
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
                      {candidate.compatibilityScore}% Match Score
                    </span>
                    {candidate.isVerifiedProfile && (
                      <span className="dater-profile-card__verified">
                        <BadgeCheck size={12} /> Verified
                      </span>
                    )}
                  </div>

                  <div className="dater-profile-card__body">
                    <h3 className="dater-profile-card__name">
                      {candidate.name}
                      {candidate.age ? `, ${candidate.age}` : ''}
                    </h3>

                    <div className="dater-profile-card__meta">
                      <span>
                        <MapPin size={13} /> {candidate.city}
                        {candidate.state ? `, ${candidate.state}` : ''}
                      </span>
                      <span>• {candidate.religion}</span>
                      <span>
                        <Briefcase size={13} /> {candidate.occupation}
                      </span>
                    </div>

                    <p className="dater-profile-card__bio">{candidate.bio}</p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                      {(candidate.compatibilityNotes || []).slice(0, 2).map((note) => (
                        <span key={note} className="dater-badge dater-badge--gold">
                          {note}
                        </span>
                      ))}
                    </div>

                    <div className="dater-profile-card__actions">
                      <Button
                        variant={matched || liked ? 'outline' : 'gold'}
                        size="sm"
                        icon={Heart}
                        iconPosition="left"
                        disabled={liked || matched}
                        onClick={() => handleLike(candidate)}
                      >
                        {matched ? 'Matched' : liked ? 'Liked' : 'Like'}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        icon={X}
                        iconPosition="left"
                        onClick={() => handlePass(candidate.id)}
                      >
                        Pass
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        icon={Eye}
                        iconPosition="left"
                        onClick={() => handleOpenProfile(candidate)}
                      >
                        View Full Profile
                      </Button>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>

          {discoverPagination.totalPages > 1 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
              <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                Page {discoverPagination.page} of {discoverPagination.totalPages} ({discoverPagination.total} members)
              </span>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page >= discoverPagination.totalPages}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </>
      )}

      <ProfileModal
        candidate={selectedCandidate}
        onClose={() => setSelectedCandidate(null)}
      />
    </div>
  );
}
