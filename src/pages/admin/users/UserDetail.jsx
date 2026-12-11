import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  User,
  Link2,
  Sparkles,
  ShieldCheck,
  Flag,
  MessageSquare,
  CheckCircle2,
} from 'lucide-react';
import Button from '../../../components/ui/Button';
import EmptyState from '../../../components/guardian/EmptyState';
import AdminStatusBadge from '../components/AdminStatusBadge';
import AdminActionModal from '../components/AdminActionModal';
import { useAdmin } from '../context/AdminContext';

export default function UserDetail() {
  const { id } = useParams();
  const {
    unifiedUsers,
    platformMatches,
    platformEngagements,
    guardianData,
    verificationData,
    complaints,
    auditLogs,
    changeUserStatus,
    addUserAdminNote,
  } = useAdmin();

  const [noteInput, setNoteInput] = useState('');
  const [modalAction, setModalAction] = useState(null);
  const [toast, setToast] = useState('');

  const user = unifiedUsers.find((u) => u.id === id);

  if (!user) {
    return (
      <div className="gdn-page">
        <EmptyState
          icon={User}
          title="User Account Not Found"
          message={`No active user matched ID "${id}".`}
          action={<Button to="/admin/users" variant="gold">Return to All Users</Button>}
        />
      </div>
    );
  }

  const userMatches = platformMatches.filter(
    (m) => m.daterAId === user.id || m.daterBId === user.id || m.daterA === user.fullName || m.daterB === user.fullName
  );
  const userEngagements = platformEngagements.filter((e) =>
    e.coupleNames?.toLowerCase().includes(user.fullName.toLowerCase())
  );
  const userAssignments = guardianData.assignments.filter(
    (a) =>
      user.role === 'Guardian' ||
      a.coupleNames?.toLowerCase().includes(user.fullName.toLowerCase())
  );
  const userVerifications = verificationData.cases.filter(
    (c) =>
      c.assignedOfficer?.id === user.id ||
      c.guardian?.id === user.id ||
      c.coupleNames?.toLowerCase().includes(user.fullName.toLowerCase())
  );
  const userComplaints = complaints.filter(
    (cmp) =>
      cmp.reporterId === user.id ||
      cmp.reportedUserId === user.id ||
      cmp.reporter === user.fullName ||
      cmp.reportedUser === user.fullName
  );
  const userAuditActivity = auditLogs.filter(
    (l) => l.referenceId === user.id || l.target?.includes(user.id)
  );

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    addUserAdminNote(user.id, noteInput);
    setNoteInput('');
    setToast('Administrative note saved.');
    setTimeout(() => setToast(''), 3000);
  };

  return (
    <div className="gdn-page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
        <Link to="/admin/users" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600 }}>
          <ArrowLeft size={16} /> Back to All Users
        </Link>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <span className="gdn-badge gdn-badge--gold">{user.role}</span>
          <AdminStatusBadge status={user.status} />
        </div>
      </div>

      {toast && (
        <div className="gdn-toast" role="status">
          <CheckCircle2 size={16} /> <span>{toast}</span>
        </div>
      )}

      {/* Profile Header */}
      <section className="gdn-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <img
              src={user.photo}
              alt={user.fullName}
              style={{ width: 76, height: 76, borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--color-champagne-gold)' }}
            />
            <div>
              <span className="gdn-badge gdn-badge--muted">{user.id}</span>
              <h2 style={{ fontSize: '1.45rem', marginTop: '0.2rem' }}>{user.fullName}</h2>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                {user.email} • {user.phone} • Registered {user.registrationDate}
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.55rem' }}>
            {user.status !== 'Suspended' ? (
              <Button variant="outline" size="sm" onClick={() => setModalAction('Suspended')}>
                Suspend Account
              </Button>
            ) : (
              <Button variant="gold" size="sm" onClick={() => setModalAction('Active')}>
                Reactivate Account
              </Button>
            )}
          </div>
        </div>

        <div className="vrf-report-box" style={{ marginTop: '1rem' }}>
          <div><strong>Role:</strong> {user.role}</div>
          <div><strong>Status:</strong> {user.status}</div>
          <div><strong>Location:</strong> {user.location || '—'}</div>
          <div><strong>Religion:</strong> {user.religion || '—'}</div>
          {user.occupation && <div><strong>Occupation:</strong> {user.occupation}</div>}
          {user.marriageIntention && <div><strong>Marriage Intention:</strong> {user.marriageIntention}</div>}
          {typeof user.profileCompletion === 'number' && (
            <div><strong>Profile Completion:</strong> {user.profileCompletion}%</div>
          )}
        </div>
      </section>

      {/* Matches & Engagements */}
      <section className="gdn-split-grid">
        <div className="gdn-card">
          <div className="gdn-card__header">
            <h3 className="gdn-card__title"><Link2 size={18} /> Matches ({userMatches.length})</h3>
          </div>
          {userMatches.length === 0 ? (
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>No linked matches recorded.</p>
          ) : (
            userMatches.map((m) => (
              <div key={m.id} style={{ padding: '0.55rem 0', borderBottom: '1px solid var(--color-border-light)', fontSize: '0.85rem' }}>
                <strong>{m.daterA} &amp; {m.daterB}</strong> • {m.matchDate} • <AdminStatusBadge status={m.status} />
              </div>
            ))
          )}
        </div>

        <div className="gdn-card">
          <div className="gdn-card__header">
            <h3 className="gdn-card__title"><Sparkles size={18} /> Engagements &amp; Assignments ({userEngagements.length || userAssignments.length})</h3>
          </div>
          {userEngagements.length === 0 && userAssignments.length === 0 ? (
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>No engagements or Guardian assignments linked.</p>
          ) : (
            <>
              {userEngagements.map((e) => (
                <div key={e.coupleId} style={{ padding: '0.55rem 0', borderBottom: '1px solid var(--color-border-light)', fontSize: '0.85rem' }}>
                  <strong>{e.coupleNames}</strong> ({e.assignmentId}) • {e.caseStatus}
                </div>
              ))}
              {user.role === 'Guardian' && userAssignments.map((a) => (
                <div key={a.id} style={{ padding: '0.55rem 0', borderBottom: '1px solid var(--color-border-light)', fontSize: '0.85rem' }}>
                  <strong>{a.id}</strong> — {a.coupleNames} • <AdminStatusBadge status={a.status} />
                </div>
              ))}
            </>
          )}
        </div>
      </section>

      {/* Verification History & Reports */}
      <section className="gdn-split-grid">
        <div className="gdn-card">
          <div className="gdn-card__header">
            <h3 className="gdn-card__title"><ShieldCheck size={18} /> Verification History ({userVerifications.length})</h3>
          </div>
          {userVerifications.length === 0 ? (
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>No verification cases linked.</p>
          ) : (
            userVerifications.map((c) => (
              <div key={c.id} style={{ padding: '0.55rem 0', borderBottom: '1px solid var(--color-border-light)', fontSize: '0.85rem' }}>
                <strong>{c.id}</strong> — {c.coupleNames} • <AdminStatusBadge status={c.effectiveStatus || c.status} />
              </div>
            ))
          )}
        </div>

        <div className="gdn-card">
          <div className="gdn-card__header">
            <h3 className="gdn-card__title"><Flag size={18} /> Reports &amp; Complaints ({userComplaints.length})</h3>
          </div>
          {userComplaints.length === 0 ? (
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>No safety reports linked to this account.</p>
          ) : (
            userComplaints.map((cmp) => (
              <div key={cmp.id} style={{ padding: '0.55rem 0', borderBottom: '1px solid var(--color-border-light)', fontSize: '0.85rem' }}>
                <strong>{cmp.id}</strong> ({cmp.category}) • <AdminStatusBadge status={cmp.status} />
              </div>
            ))
          )}
        </div>
      </section>

      {/* Admin Notes & Audit Activity */}
      <section className="gdn-split-grid">
        <div className="gdn-card">
          <div className="gdn-card__header">
            <h3 className="gdn-card__title"><MessageSquare size={18} /> Administrative Notes</h3>
          </div>
          <form onSubmit={handleAddNote} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.85rem' }}>
            <input
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              placeholder="Record administrative note on this user..."
              style={{
                flex: 1,
                padding: '0.5rem 0.75rem',
                borderRadius: '8px',
                border: '1px solid var(--color-border-light)',
                backgroundColor: 'var(--bg-input)',
              }}
            />
            <Button type="submit" variant="gold" size="sm">Add Note</Button>
          </form>
          {(user.notes || []).length === 0 ? (
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>No admin notes logged yet.</p>
          ) : (
            user.notes.map((n) => (
              <div key={n.id} style={{ padding: '0.6rem 0.8rem', borderRadius: '8px', backgroundColor: 'var(--bg-page)', marginBottom: '0.45rem', fontSize: '0.83rem' }}>
                <p>{n.text}</p>
                <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>{n.author} • {n.date}</span>
              </div>
            ))
          )}
        </div>

        <div className="gdn-card">
          <div className="gdn-card__header">
            <h3 className="gdn-card__title">Account Audit Activity ({userAuditActivity.length})</h3>
          </div>
          {userAuditActivity.length === 0 ? (
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>No administrative audit entries recorded yet for {user.id}.</p>
          ) : (
            userAuditActivity.map((log) => (
              <div key={log.id} style={{ padding: '0.55rem 0', borderBottom: '1px solid var(--color-border-light)', fontSize: '0.82rem' }}>
                <span className="adm-audit-badge">{log.id}</span> <strong>{log.action}</strong> — {log.reason} ({log.date})
              </div>
            ))
          )}
        </div>
      </section>

      <AdminActionModal
        open={Boolean(modalAction)}
        title={modalAction === 'Suspended' ? `Suspend ${user.fullName}?` : `Reactivate ${user.fullName}?`}
        message="Update this user's account status and append an immutable Audit Log record."
        confirmLabel={modalAction === 'Suspended' ? 'Suspend User' : 'Reactivate User'}
        onConfirm={(reason) => {
          changeUserStatus(user.id, modalAction, reason);
          setModalAction(null);
        }}
        onCancel={() => setModalAction(null)}
      />
    </div>
  );
}
