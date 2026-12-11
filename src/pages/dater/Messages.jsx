import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Send,
  ShieldAlert,
  Ban,
  Check,
  CheckCheck,
  Info,
  MessageSquare,
  VolumeX,
  UserX,
} from 'lucide-react';
import Button from '../../components/ui/Button';
import ConfirmDialog from '../../components/dater/ConfirmDialog';
import { useDater } from '../../context/DaterContext';

export default function Messages() {
  const {
    conversations,
    typingByConv,
    blockedUsers,
    mutedUsers = [],
    getCandidateById,
    joinConversationRoom,
    loadConversationMessages,
    sendMessage,
    markConversationRead,
    emitTyping,
    emitStopTyping,
    blockCandidate,
    muteCandidate,
    unmatchById,
    reportCandidate,
  } = useDater();

  const [searchParams] = useSearchParams();
  const requestedCandidateId = searchParams.get('candidate');

  const visibleConversations = useMemo(
    () => conversations.filter((c) => !blockedUsers.some((b) => b.id === c.candidateId)),
    [conversations, blockedUsers]
  );

  const [activeConvId, setActiveConvId] = useState(
    () =>
      visibleConversations.find((c) => c.candidateId === requestedCandidateId)?.id ||
      visibleConversations[0]?.id ||
      null
  );

  const [draft, setDraft] = useState('');
  const [confirmAction, setConfirmAction] = useState(null); // { type: 'block' | 'report' | 'unmatch', candidate }
  const [reportCategory, setReportCategory] = useState('Misrepresentation');
  const [reportNote, setReportNote] = useState('');
  const [statusNotice, setStatusNotice] = useState('');
  const [sendError, setSendError] = useState('');
  const messagesEndRef = useRef(null);
  const typingTimerRef = useRef(null);

  useEffect(() => {
    if (requestedCandidateId) {
      const target = visibleConversations.find((c) => c.candidateId === requestedCandidateId);
      if (target) setActiveConvId(target.id);
    }
  }, [requestedCandidateId, visibleConversations]);

  const activeConv =
    visibleConversations.find((c) => c.id === activeConvId) || visibleConversations[0] || null;
  const activeCandidate = activeConv ? getCandidateById(activeConv.candidateId) : null;

  useEffect(() => {
    if (!activeConv?.id) return;
    joinConversationRoom(activeConv.id);
    loadConversationMessages(activeConv.id).catch(() => {});
  }, [activeConv?.id, joinConversationRoom, loadConversationMessages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [activeConv?.id, activeConv?.messages?.length]);

  const handleSelectConversation = (conv) => {
    setActiveConvId(conv.id);
    if (conv.unreadCount > 0) {
      markConversationRead(conv.id);
    }
  };

  const handleDraftChange = (e) => {
    const val = e.target.value;
    setDraft(val);
    if (!activeConv?.id) return;
    emitTyping(activeConv.id);
    if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    typingTimerRef.current = setTimeout(() => {
      emitStopTyping(activeConv.id);
    }, 1500);
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!activeConv || !draft.trim()) return;
    const textToSend = draft;
    setDraft('');
    setSendError('');
    emitStopTyping(activeConv.id);
    try {
      await sendMessage(activeConv.id, textToSend);
    } catch (err) {
      setDraft(textToSend);
      setSendError(err?.message || 'Unable to send message.');
    }
  };

  const handleConfirmSafetyAction = async () => {
    if (!confirmAction) return;
    const { type, candidate } = confirmAction;
    try {
      if (type === 'block') {
        await blockCandidate(candidate.id);
        setStatusNotice(`${candidate.name} has been blocked.`);
      } else if (type === 'unmatch') {
        await unmatchById(candidate.id);
        setStatusNotice(`Unmatched with ${candidate.name}.`);
      } else if (type === 'report') {
        await reportCandidate(
          candidate.id,
          `Reported (${reportCategory})`,
          reportCategory,
          reportNote.trim() || 'Flagged during matched conversation.'
        );
        setReportNote('');
        setStatusNotice(`Safety report (${reportCategory}) forwarded to Moderation & Verification Queue.`);
      }
    } catch (err) {
      setSendError(err?.message || 'Safety action could not be completed.');
    }
    setConfirmAction(null);
    setTimeout(() => setStatusNotice(''), 4000);
  };

  return (
    <div className="dater-page">
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontSize: '0.82rem',
          color: 'var(--text-secondary)',
        }}
      >
        <Info size={15} style={{ color: 'var(--color-champagne-gold)' }} />
        <span>
          <strong>Real-Time Encrypted Messaging:</strong> Messages sync securely with MongoDB and
          Socket.IO between matched participants only.
        </span>
      </div>

      {sendError && <p className="dater-error">{sendError}</p>}

      {statusNotice && (
        <div className="dater-toast" role="status">
          <span>{statusNotice}</span>
        </div>
      )}

      {visibleConversations.length === 0 ? (
        <section className="dater-card" style={{ textAlign: 'center', padding: '2.5rem' }}>
          <MessageSquare
            size={30}
            style={{ color: 'var(--color-champagne-gold)', marginInline: 'auto', marginBottom: '0.6rem' }}
          />
          <h3>No Active Conversations</h3>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
            Match with someone in Discover or Likes to start a respectful conversation here.
          </p>
        </section>
      ) : (
        <div className="dater-chat-shell">
          {/* LEFT SIDE: Conversation List */}
          <aside className="dater-chat-list" aria-label="Conversations">
            {visibleConversations.map((conv) => {
              const cand = getCandidateById(conv.candidateId);
              if (!cand) return null;
              const lastMsg = conv.messages[conv.messages.length - 1];
              const isActive = activeConv?.id === conv.id;

              return (
                <button
                  key={conv.id}
                  type="button"
                  className={`dater-chat-list__item ${isActive ? 'dater-chat-list__item--active' : ''}`}
                  onClick={() => handleSelectConversation(conv)}
                >
                  <img
                    src={cand.photo}
                    alt={cand.name}
                    className="dater-chat-list__avatar"
                  />
                  <div className="dater-chat-list__meta">
                    <div className="dater-chat-list__top">
                      <strong>{cand.name}</strong>
                      <span>{conv.lastUpdated}</span>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.4rem',
                      }}
                    >
                      <span className="dater-chat-list__preview">
                        {lastMsg?.text || 'Start a conversation...'}
                      </span>
                      {conv.unreadCount > 0 && (
                        <span className="dater-sidebar__badge">{conv.unreadCount}</span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </aside>

          {/* RIGHT SIDE: Message Thread */}
          {activeConv && activeCandidate && (
            <section className="dater-chat-main" aria-label="Active Conversation">
              <header className="dater-chat-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <img
                    src={activeCandidate.photo}
                    alt={activeCandidate.name}
                    className="dater-chat-list__avatar"
                  />
                  <div>
                    <strong style={{ display: 'block', color: 'var(--text-heading)' }}>
                      {activeCandidate.name}, {activeCandidate.age}
                    </strong>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      {typingByConv[activeConv.id]
                        ? 'Typing...'
                        : `${activeCandidate.city} • ${activeCandidate.occupation}`}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                  <Button
                    variant="outline"
                    size="sm"
                    icon={VolumeX}
                    iconPosition="left"
                    onClick={async () => {
                      await muteCandidate(activeCandidate.id);
                      const isMuted = mutedUsers.includes(activeCandidate.id);
                      setStatusNotice(
                        isMuted
                          ? `Unmuted notifications for ${activeCandidate.name}.`
                          : `Muted alerts for ${activeCandidate.name}.`
                      );
                      setTimeout(() => setStatusNotice(''), 3500);
                    }}
                  >
                    {mutedUsers.includes(activeCandidate.id) ? 'Unmute' : 'Mute'}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    icon={UserX}
                    iconPosition="left"
                    onClick={() => setConfirmAction({ type: 'unmatch', candidate: activeCandidate })}
                  >
                    Unmatch
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    icon={Ban}
                    iconPosition="left"
                    onClick={() => setConfirmAction({ type: 'block', candidate: activeCandidate })}
                  >
                    Block
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={ShieldAlert}
                    iconPosition="left"
                    onClick={() => setConfirmAction({ type: 'report', candidate: activeCandidate })}
                  >
                    Report
                  </Button>
                </div>
              </header>

              <div className="dater-chat-messages">
                {activeConv.messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`dater-bubble ${
                      msg.sender === 'me' ? 'dater-bubble--me' : 'dater-bubble--them'
                    }`}
                  >
                    <p>{msg.text}</p>
                    <div className="dater-bubble__meta">
                      <span>{msg.timestamp}</span>
                      {msg.sender === 'me' ? (
                        msg.read ? (
                          <CheckCheck size={13} aria-label="Read" />
                        ) : (
                          <Check size={13} aria-label="Sent" />
                        )
                      ) : (
                        <span>{msg.read ? 'Read' : 'Unread'}</span>
                      )}
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              <form className="dater-chat-composer" onSubmit={handleSend}>
                <input
                  type="text"
                  value={draft}
                  onChange={handleDraftChange}
                  placeholder={`Write a respectful message to ${activeCandidate.name}...`}
                  aria-label="Message input"
                />
                <Button type="submit" variant="gold" size="sm" icon={Send}>
                  Send
                </Button>
              </form>
            </section>
          )}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(confirmAction)}
        title={
          confirmAction?.type === 'block'
            ? 'Block This Member?'
            : confirmAction?.type === 'unmatch'
              ? 'Unmatch This Member?'
              : 'Report This Member to Moderation?'
        }
        message={
          confirmAction?.type === 'block'
            ? `Blocking ${confirmAction?.candidate?.name} will hide their profile and pause messaging in this demo session.`
            : confirmAction?.type === 'unmatch'
              ? `Unmatching ${confirmAction?.candidate?.name} removes them from active matches and messaging.`
              : `Submit a safety review report regarding ${confirmAction?.candidate?.name}?`
        }
        confirmLabel={
          confirmAction?.type === 'block'
            ? 'Block User'
            : confirmAction?.type === 'unmatch'
              ? 'Unmatch User'
              : 'Submit Report'
        }
        variant="danger"
        onConfirm={handleConfirmSafetyAction}
        onCancel={() => setConfirmAction(null)}
      >
        {confirmAction?.type === 'report' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', marginBottom: '0.85rem' }}>
            <label htmlFor="chat-report-cat" style={{ fontSize: '0.82rem', fontWeight: 600 }}>
              Report Category
            </label>
            <select
              id="chat-report-cat"
              value={reportCategory}
              onChange={(e) => setReportCategory(e.target.value)}
              style={{
                padding: '0.45rem 0.65rem',
                borderRadius: '8px',
                border: '1px solid var(--color-border-light)',
              }}
            >
              <option value="Fake identity">Fake identity</option>
              <option value="Scam">Scam</option>
              <option value="Harassment">Harassment</option>
              <option value="Abuse">Abuse</option>
              <option value="Inappropriate content">Inappropriate content</option>
              <option value="Misrepresentation">Misrepresentation</option>
              <option value="Suspicious activity">Suspicious activity</option>
            </select>
            <textarea
              rows={2}
              value={reportNote}
              onChange={(e) => setReportNote(e.target.value)}
              placeholder="Provide brief context for Moderation & Verification..."
              style={{
                padding: '0.45rem 0.65rem',
                borderRadius: '8px',
                border: '1px solid var(--color-border-light)',
              }}
            />
          </div>
        )}
      </ConfirmDialog>
    </div>
  );
}
