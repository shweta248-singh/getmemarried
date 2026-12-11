import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  HeartHandshake,
  MessageSquare,
  Eye,
  MapPin,
  Calendar,
  Search,
  Gem,
  UserX,
} from 'lucide-react';
import Button from '../../components/ui/Button';
import ProfileModal from '../../components/dater/ProfileModal';
import ConfirmDialog from '../../components/dater/ConfirmDialog';
import { useDater } from '../../context/DaterContext';

export default function Matches() {
  const {
    matches,
    blockedUsers,
    getCandidateById,
    sendEngagementRequest,
    unmatchById,
    engagements,
  } = useDater();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState('');
  const [stageFilter, setStageFilter] = useState('All');
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [unmatchTarget, setUnmatchTarget] = useState(null);
  const [statusError, setStatusError] = useState('');

  const visibleMatches = useMemo(() => {
    return matches
      .filter((m) => !blockedUsers.some((b) => b.id === m.candidateId))
      .map((m) => ({
        ...m,
        candidate: getCandidateById(m.candidateId),
      }))
      .filter(({ candidate, stage }) => {
        if (!candidate) return false;
        if (stageFilter !== 'All' && !stage.toLowerCase().includes(stageFilter.toLowerCase())) {
          return false;
        }
        if (searchTerm.trim()) {
          const q = searchTerm.toLowerCase();
          return `${candidate.name} ${candidate.city} ${candidate.occupation}`
            .toLowerCase()
            .includes(q);
        }
        return true;
      });
  }, [matches, blockedUsers, getCandidateById, searchTerm, stageFilter]);

  return (
    <div className="dater-page">
      <section className="dater-card">
        <div className="dater-card__header">
          <div>
            <h2 className="dater-card__title">
              <HeartHandshake size={19} /> Mutual Matches ({visibleMatches.length})
            </h2>
            <p className="dater-card__subtitle">
              Connections with mutual interest. Start a conversation or progress toward GetMe Engage.
            </p>
          </div>
          <span className="dater-badge dater-badge--gold">Demo Match List</span>
        </div>

        <div className="dater-form-grid" style={{ marginBottom: '1.25rem' }}>
          <div className="dater-field">
            <label htmlFor="match-search">Search Matches</label>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <Search
                size={15}
                style={{ position: 'absolute', left: '0.85rem', color: 'var(--text-muted)' }}
              />
              <input
                id="match-search"
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by name, city, or occupation..."
                style={{ paddingLeft: '2.3rem' }}
              />
            </div>
          </div>

          <div className="dater-field">
            <label htmlFor="match-stage">Filter by Stage</label>
            <select
              id="match-stage"
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value)}
            >
              <option value="All">All Match Stages</option>
              <option value="Communicating">Communicating</option>
              <option value="Engage">Ready for GetMe Engage</option>
              <option value="Connected">Connected</option>
            </select>
          </div>
        </div>

        {visibleMatches.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            No matches match your search criteria. Visit Discover or Likes to build new connections.
          </p>
        ) : (
          <div className="dater-profiles-grid">
            {visibleMatches.map(({ id, matchedDate, stage, candidate }) => {
              const engageSent =
                engagements.sent.some((e) => e.candidateId === candidate.id) ||
                engagements.active.some((e) => e.candidateId === candidate.id);

              return (
                <article key={id} className="dater-profile-card">
                  <div className="dater-profile-card__media">
                    <img
                      src={candidate.photo}
                      alt={candidate.name}
                      className="dater-profile-card__img"
                    />
                    <span className="dater-profile-card__compat">{stage}</span>
                  </div>

                  <div className="dater-profile-card__body">
                    <h3 className="dater-profile-card__name">
                      {candidate.name}, {candidate.age}
                    </h3>

                    <div className="dater-profile-card__meta">
                      <span>
                        <MapPin size={13} /> {candidate.city}, {candidate.state}
                      </span>
                      <span>
                        <Calendar size={13} /> Matched {matchedDate}
                      </span>
                    </div>

                    <p className="dater-profile-card__bio">{candidate.bio}</p>

                    <div className="dater-profile-card__actions">
                      <Button
                        variant="primary"
                        size="sm"
                        icon={MessageSquare}
                        iconPosition="left"
                        onClick={() => navigate(`/dater/messages?candidate=${candidate.id}`)}
                      >
                        Start Conversation
                      </Button>

                      <Button
                        variant="outline"
                        size="sm"
                        icon={Eye}
                        iconPosition="left"
                        onClick={() => setSelectedCandidate(candidate)}
                      >
                        Profile
                      </Button>

                      {!engageSent && (
                        <Button
                          variant="gold"
                          size="sm"
                          icon={Gem}
                          iconPosition="left"
                          onClick={async () => {
                            setStatusError('');
                            try {
                              await sendEngagementRequest(candidate.id, undefined, id);
                            } catch (err) {
                              setStatusError(err?.message || 'Unable to send engagement request.');
                            }
                          }}
                        >
                          Engage
                        </Button>
                      )}

                      <Button
                        variant="ghost"
                        size="sm"
                        icon={UserX}
                        iconPosition="left"
                        onClick={() => setUnmatchTarget({ matchId: id, name: candidate.name })}
                      >
                        Unmatch
                      </Button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {statusError && <p className="dater-error">{statusError}</p>}

      <ProfileModal
        candidate={selectedCandidate}
        onClose={() => setSelectedCandidate(null)}
      />

      <ConfirmDialog
        open={Boolean(unmatchTarget)}
        title="Unmatch Connection?"
        message={`Remove ${unmatchTarget?.name} from your Matches and close the conversation?`}
        confirmLabel="Unmatch"
        variant="danger"
        onConfirm={async () => {
          if (unmatchTarget) {
            setStatusError('');
            try {
              await unmatchById(unmatchTarget.matchId);
            } catch (err) {
              setStatusError(err?.message || 'Cannot unmatch right now.');
            }
          }
          setUnmatchTarget(null);
        }}
        onCancel={() => setUnmatchTarget(null)}
      />
    </div>
  );
}
