import { useState } from 'react';
import { Heart, Eye, Clock, MapPin, Briefcase, Sparkles, XCircle } from 'lucide-react';
import Button from '../../components/ui/Button';
import ProfileModal from '../../components/dater/ProfileModal';
import { useDater } from '../../context/DaterContext';

export default function Likes() {
  const { receivedLikes, sentLikes, getCandidateById, likeCandidate, withdrawSentLike } = useDater();
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [matchedNotice, setMatchedNotice] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleLikeBack = async (candidate) => {
    setErrorMsg('');
    try {
      const res = await likeCandidate(candidate.id);
      if (res?.matched) {
        setMatchedNotice(`Mutual Match created with ${candidate.name}! Check Matches & Messages.`);
        setTimeout(() => setMatchedNotice(''), 4500);
      }
    } catch (err) {
      setErrorMsg(err?.message || 'Unable to process like right now.');
    }
  };

  const handleWithdraw = async (candidate) => {
    setErrorMsg('');
    try {
      await withdrawSentLike(candidate.id);
      setMatchedNotice(`Withdrew like for ${candidate.name}.`);
      setTimeout(() => setMatchedNotice(''), 3000);
    } catch (err) {
      setErrorMsg(err?.message || 'Unable to withdraw like.');
    }
  };

  return (
    <div className="dater-page">
      {matchedNotice && (
        <div className="dater-toast" role="status">
          <Sparkles size={18} />
          <span>{matchedNotice}</span>
        </div>
      )}
      {errorMsg && <p className="dater-error">{errorMsg}</p>}

      {/* Received Likes */}
      <section className="dater-card">
        <div className="dater-card__header">
          <div>
            <h2 className="dater-card__title">
              <Heart size={19} /> Received Likes ({receivedLikes.length})
            </h2>
            <p className="dater-card__subtitle">
              Members who liked your profile. Like back to unlock a mutual match and begin chatting.
            </p>
          </div>
          <span className="dater-badge dater-badge--gold">Demo Interactions</span>
        </div>

        {receivedLikes.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            You have responded to all received likes. Explore Discover for new connections.
          </p>
        ) : (
          <div className="dater-profiles-grid">
            {receivedLikes.map((item) => {
              const candidate = getCandidateById(item.candidateId);
              if (!candidate) return null;
              return (
                <article key={item.candidateId} className="dater-profile-card">
                  <div className="dater-profile-card__media">
                    <img
                      src={candidate.photo}
                      alt={candidate.name}
                      className="dater-profile-card__img"
                    />
                    <span className="dater-profile-card__compat">Liked You • {item.likedAt}</span>
                  </div>
                  <div className="dater-profile-card__body">
                    <h3 className="dater-profile-card__name">
                      {candidate.name}, {candidate.age}
                    </h3>
                    <div className="dater-profile-card__meta">
                      <span>
                        <MapPin size={13} /> {candidate.city}
                      </span>
                      <span>
                        <Briefcase size={13} /> {candidate.occupation}
                      </span>
                    </div>
                    <p className="dater-profile-card__bio">{item.note}</p>
                    <div className="dater-profile-card__actions">
                      <Button
                        variant="gold"
                        size="sm"
                        icon={Heart}
                        iconPosition="left"
                        onClick={() => handleLikeBack(candidate)}
                      >
                        Like Back
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        icon={Eye}
                        iconPosition="left"
                        onClick={() => setSelectedCandidate(candidate)}
                      >
                        View Profile
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        icon={XCircle}
                        iconPosition="left"
                        onClick={() => handleWithdraw(candidate)}
                      >
                        Withdraw
                      </Button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Sent Likes */}
      <section className="dater-card">
        <div className="dater-card__header">
          <div>
            <h2 className="dater-card__title">
              <Clock size={19} /> Sent Likes ({sentLikes.length})
            </h2>
            <p className="dater-card__subtitle">
              Profiles you have liked and are currently awaiting response from.
            </p>
          </div>
        </div>

        {sentLikes.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            No pending sent likes right now.
          </p>
        ) : (
          <div className="dater-profiles-grid">
            {sentLikes.map((item) => {
              const candidate = getCandidateById(item.candidateId);
              if (!candidate) return null;
              return (
                <article key={item.candidateId} className="dater-profile-card">
                  <div className="dater-profile-card__media">
                    <img
                      src={candidate.photo}
                      alt={candidate.name}
                      className="dater-profile-card__img"
                    />
                    <span className="dater-profile-card__compat">{item.status}</span>
                  </div>
                  <div className="dater-profile-card__body">
                    <h3 className="dater-profile-card__name">
                      {candidate.name}, {candidate.age}
                    </h3>
                    <div className="dater-profile-card__meta">
                      <span>
                        <MapPin size={13} /> {candidate.city}
                      </span>
                      <span>• Sent {item.likedAt}</span>
                    </div>
                    <p className="dater-profile-card__bio">{candidate.bio}</p>
                    <div className="dater-profile-card__actions">
                      <Button
                        variant="outline"
                        size="sm"
                        icon={Eye}
                        iconPosition="left"
                        onClick={() => setSelectedCandidate(candidate)}
                      >
                        View Profile
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        icon={XCircle}
                        iconPosition="left"
                        onClick={() => handleWithdraw(candidate)}
                      >
                        Withdraw
                      </Button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <ProfileModal
        candidate={selectedCandidate}
        onClose={() => setSelectedCandidate(null)}
      />
    </div>
  );
}
