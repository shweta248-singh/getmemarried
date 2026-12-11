import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Flag, MessageSquare, CheckCircle2, Ban, ShieldAlert } from 'lucide-react';
import Button from '../../../components/ui/Button';
import EmptyState from '../../../components/guardian/EmptyState';
import AdminStatusBadge from '../components/AdminStatusBadge';
import AdminActionModal from '../components/AdminActionModal';
import { useAdmin } from '../context/AdminContext';

export default function ReportDetail() {
  const { id } = useParams();
  const { complaints, addComplaintNote, updateComplaintStatus } = useAdmin();

  const [noteText, setNoteText] = useState('');
  const [modalAction, setModalAction] = useState(null); // { status, suspend }
  const [toast, setToast] = useState('');

  const report = complaints.find((c) => c.id === id);

  if (!report) {
    return (
      <div className="gdn-page">
        <EmptyState
          icon={Flag}
          title="Complaint Record Not Found"
          message={`No complaint or report matched ID "${id}".`}
          action={<Button to="/admin/reports" variant="gold">Return to Reports &amp; Complaints</Button>}
        />
      </div>
    );
  }

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    addComplaintNote(report.id, noteText);
    setNoteText('');
    setToast('Internal safety investigation note recorded.');
    setTimeout(() => setToast(''), 3000);
  };

  return (
    <div className="gdn-page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
        <Link to="/admin/reports" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600 }}>
          <ArrowLeft size={16} /> Back to Reports &amp; Complaints
        </Link>
        <div style={{ display: 'flex', gap: '0.45rem' }}>
          <span className="gdn-badge gdn-badge--gold">{report.id}</span>
          <AdminStatusBadge status={report.priority} />
          <AdminStatusBadge status={report.status} />
        </div>
      </div>

      {toast && (
        <div className="gdn-toast" role="status">
          <CheckCircle2 size={16} /> <span>{toast}</span>
        </div>
      )}

      <section className="gdn-card">
        <div className="gdn-card__header">
          <div>
            <h2 className="gdn-card__title"><Flag size={19} /> {report.category} — {report.reportedUser}</h2>
            <p className="gdn-card__subtitle">
              Reported by {report.reporter} on {report.submittedDate}
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
            <Button variant="outline" size="sm" onClick={() => setModalAction({ status: 'Under Investigation', suspend: false })}>
              Investigate
            </Button>
            <Button variant="primary" size="sm" icon={ShieldAlert} onClick={() => setModalAction({ status: 'Escalated', suspend: false })}>
              Escalate
            </Button>
            <Button variant="gold" size="sm" icon={CheckCircle2} onClick={() => setModalAction({ status: 'Resolved', suspend: false })}>
              Resolve
            </Button>
            <Button variant="outline" size="sm" icon={Ban} onClick={() => setModalAction({ status: 'Resolved', suspend: true })}>
              Resolve &amp; Suspend User
            </Button>
          </div>
        </div>

        <div className="vrf-report-box" style={{ marginBottom: '1rem' }}>
          <div><strong>Report ID:</strong> {report.id}</div>
          <div><strong>Category:</strong> {report.category}</div>
          <div><strong>Reporter:</strong> {report.reporter}</div>
          <div><strong>Reported User:</strong> {report.reportedUser}</div>
          <div><strong>Priority:</strong> {report.priority}</div>
          <div><strong>Status:</strong> {report.status}</div>
        </div>

        <div style={{ fontSize: '0.88rem', marginBottom: '0.75rem' }}>
          <strong>Complaint Description:</strong>
          <p style={{ color: 'var(--text-secondary)', marginTop: 2 }}>{report.description}</p>
        </div>

        {report.resolutionReason && (
          <div style={{ padding: '0.65rem 0.85rem', borderRadius: '8px', backgroundColor: 'var(--color-success-bg)', fontSize: '0.85rem' }}>
            <strong>Resolution Reason:</strong> {report.resolutionReason}
          </div>
        )}
      </section>

      <section className="gdn-card">
        <div className="gdn-card__header">
          <h3 className="gdn-card__title"><MessageSquare size={18} /> Internal Investigation Notes ({report.notes?.length || 0})</h3>
        </div>
        <form onSubmit={handleAddNote} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.9rem' }}>
          <input
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            placeholder="Record internal safety note..."
            style={{ flex: 1, padding: '0.5rem 0.75rem', borderRadius: '8px', border: '1px solid var(--color-border-light)', backgroundColor: 'var(--bg-input)' }}
          />
          <Button type="submit" variant="primary" size="sm">Add Note</Button>
        </form>

        {(report.notes || []).length === 0 ? (
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>No internal notes added yet.</p>
        ) : (
          report.notes.map((n) => (
            <div key={n.id} style={{ padding: '0.6rem 0.85rem', borderRadius: '8px', backgroundColor: 'var(--bg-page)', border: '1px solid var(--color-border-light)', marginBottom: '0.5rem', fontSize: '0.83rem' }}>
              <p>{n.text}</p>
              <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{n.author} • {n.date}</span>
            </div>
          ))
        )}
      </section>

      <AdminActionModal
        open={Boolean(modalAction)}
        title={`Update Complaint ${report.id} → ${modalAction?.status}`}
        message={
          modalAction?.suspend
            ? 'This resolves the complaint, suspends the linked reported account if registered in directory, and creates an Audit Log entry.'
            : 'Please document the administrative decision reason for the safety & audit record.'
        }
        confirmLabel="Confirm Safety Action"
        onConfirm={(reason) => {
          updateComplaintStatus(report.id, modalAction.status, reason, modalAction.suspend);
          setModalAction(null);
        }}
        onCancel={() => setModalAction(null)}
      />
    </div>
  );
}
