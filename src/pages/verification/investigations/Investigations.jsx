import { useMemo, useState } from 'react';
import { ShieldAlert, PlusCircle, CheckCircle2, MessageSquare } from 'lucide-react';
import Button from '../../../components/ui/Button';
import EmptyState from '../../../components/guardian/EmptyState';
import VerificationStatusBadge from '../components/VerificationStatusBadge';
import { useVerification } from '../context/VerificationContext';

const INV_STATUSES = ['All', 'Open', 'Under Investigation', 'Escalated', 'Resolved'];

export default function Investigations() {
  const {
    investigations,
    addInvestigationNote,
    updateInvestigationStatus,
  } = useVerification();

  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedId, setSelectedId] = useState(() => investigations[0]?.id || '');
  const [newNote, setNewNote] = useState('');
  const [resolutionText, setResolutionText] = useState('');
  const [nextStatus, setNextStatus] = useState('Under Investigation');
  const [toast, setToast] = useState('');

  const filtered = useMemo(
    () =>
      investigations.filter(
        (inv) => statusFilter === 'All' || inv.status === statusFilter
      ),
    [investigations, statusFilter]
  );

  const activeInv =
    investigations.find((inv) => inv.id === selectedId) || filtered[0] || null;

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!activeInv || !newNote.trim()) return;
    addInvestigationNote(activeInv.id, newNote);
    setNewNote('');
    setToast('Internal investigation note appended.');
    setTimeout(() => setToast(''), 3000);
  };

  const handleStatusUpdate = (e) => {
    e.preventDefault();
    if (!activeInv) return;
    updateInvestigationStatus(activeInv.id, nextStatus, resolutionText);
    setResolutionText('');
    setToast(`Investigation ${activeInv.id} status updated to ${nextStatus}.`);
    setTimeout(() => setToast(''), 3500);
  };

  return (
    <div className="gdn-page">
      <section className="gdn-card">
        <div className="gdn-card__header">
          <div>
            <h2 className="gdn-card__title">
              <ShieldAlert size={19} /> Flagged Cases &amp; Investigations ({investigations.length})
            </h2>
            <p className="gdn-card__subtitle">
              Flagged cases are never auto-approved. Track internal officer notes, safeguarding audits, and formal resolutions.
            </p>
          </div>
        </div>

        <div className="gdn-tabs" style={{ marginBottom: '1rem' }}>
          {INV_STATUSES.map((st) => (
            <button
              key={st}
              type="button"
              className={`gdn-tab ${statusFilter === st ? 'gdn-tab--active' : ''}`}
              onClick={() => setStatusFilter(st)}
            >
              {st}
            </button>
          ))}
        </div>

        {toast && (
          <div className="gdn-toast" role="status" style={{ marginBottom: '1rem' }}>
            <CheckCircle2 size={16} />
            <span>{toast}</span>
          </div>
        )}

        {filtered.length === 0 ? (
          <EmptyState
            icon={ShieldAlert}
            title="No Investigations in This Status"
            message="Flagged verification cases or Guardian escalations appear here for officer review."
          />
        ) : (
          <div className="gdn-split-grid">
            {/* Left List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              {filtered.map((inv) => {
                const isSelected = activeInv?.id === inv.id;
                return (
                  <button
                    key={inv.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(inv.id);
                      setNextStatus(inv.status);
                    }}
                    style={{
                      textAlign: 'left',
                      padding: '0.9rem 1rem',
                      borderRadius: '12px',
                      border: `1.5px solid ${
                        isSelected ? 'var(--color-champagne-gold)' : 'var(--color-border-light)'
                      }`,
                      backgroundColor: isSelected ? 'var(--color-gold-tint)' : 'var(--bg-page)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '0.5rem',
                        marginBottom: '0.3rem',
                      }}
                    >
                      <strong style={{ fontSize: '0.9rem' }}>
                        {inv.id} • {inv.coupleNames}
                      </strong>
                      <VerificationStatusBadge status={inv.status} />
                    </div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>
                      {inv.reason}
                    </p>
                    <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                      Linked Case: {inv.vrfCaseId} • Priority: {inv.priority} • Opened {inv.openedDate}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Investigation Detail Workspace */}
            {activeInv && (
              <div
                style={{
                  padding: '1.1rem',
                  borderRadius: '12px',
                  border: '1px solid var(--color-border-light)',
                  backgroundColor: 'var(--bg-page)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div>
                    <span className="gdn-badge gdn-badge--gold">{activeInv.id}</span>
                    <h3 style={{ fontSize: '1.2rem', marginTop: '0.35rem' }}>{activeInv.coupleNames}</h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      Officer: {activeInv.assignedOfficer} • Ref: {activeInv.vrfCaseId}
                    </p>
                  </div>
                  <VerificationStatusBadge status={activeInv.status} />
                </div>

                <div style={{ fontSize: '0.85rem' }}>
                  <strong>Flag / Escalation Reason:</strong>
                  <p style={{ color: 'var(--text-secondary)', marginTop: 2 }}>{activeInv.reason}</p>
                </div>

                {activeInv.resolution && (
                  <div
                    style={{
                      padding: '0.65rem 0.85rem',
                      borderRadius: '8px',
                      backgroundColor: 'var(--color-success-bg)',
                      fontSize: '0.84rem',
                    }}
                  >
                    <strong>Recorded Resolution:</strong> {activeInv.resolution}
                  </div>
                )}

                {activeInv.vrfCaseId?.startsWith('GMM-VRF-') && (
                  <div>
                    <Button to={`/verification/cases/${activeInv.vrfCaseId}`} variant="outline" size="sm">
                      Open Case {activeInv.vrfCaseId}
                    </Button>
                  </div>
                )}

                {/* Add Internal Note */}
                <form onSubmit={handleAddNote} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label htmlFor="inv-note" style={{ fontSize: '0.82rem', fontWeight: 600 }}>
                    Add Internal Investigation Note
                  </label>
                  <textarea
                    id="inv-note"
                    rows="2"
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    placeholder="Record call findings, document checks, or safeguarding observations..."
                    style={{
                      padding: '0.55rem 0.75rem',
                      borderRadius: '8px',
                      border: '1px solid var(--color-border-light)',
                      backgroundColor: 'var(--bg-input)',
                      color: 'var(--text-primary)',
                      fontSize: '0.85rem',
                    }}
                  />
                  <div>
                    <Button type="submit" variant="primary" size="sm" icon={PlusCircle} iconPosition="left">
                      Save Internal Note
                    </Button>
                  </div>
                </form>

                {/* Update Investigation Status & Resolution */}
                <form
                  onSubmit={handleStatusUpdate}
                  style={{
                    borderTop: '1px solid var(--color-border-light)',
                    paddingTop: '0.85rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.55rem',
                  }}
                >
                  <strong style={{ fontSize: '0.84rem' }}>Update Status / Record Resolution</strong>
                  <div className="gdn-form-grid">
                    <div className="gdn-field">
                      <label htmlFor="inv-status">Investigation Status</label>
                      <select
                        id="inv-status"
                        value={nextStatus}
                        onChange={(e) => setNextStatus(e.target.value)}
                      >
                        <option value="Open">Open</option>
                        <option value="Under Investigation">Under Investigation</option>
                        <option value="Escalated">Escalated</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                    </div>
                    <div className="gdn-field">
                      <label htmlFor="inv-res">Resolution / Status Summary</label>
                      <input
                        id="inv-res"
                        value={resolutionText}
                        onChange={(e) => setResolutionText(e.target.value)}
                        placeholder="Optional summary or resolution outcome..."
                      />
                    </div>
                  </div>
                  <div>
                    <Button type="submit" variant="gold" size="sm">
                      Update Investigation Status
                    </Button>
                  </div>
                </form>

                {/* Investigation History Notes */}
                <div>
                  <h4 style={{ fontSize: '0.86rem', display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.5rem' }}>
                    <MessageSquare size={15} /> Investigation History ({activeInv.notes?.length || 0})
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                    {(activeInv.notes || []).map((n) => (
                      <div
                        key={n.id}
                        style={{
                          padding: '0.55rem 0.75rem',
                          borderRadius: '8px',
                          backgroundColor: 'var(--bg-surface)',
                          border: '1px solid var(--color-border-light)',
                          fontSize: '0.82rem',
                        }}
                      >
                        <p>{n.text}</p>
                        <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                          {n.author} • {n.date}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
