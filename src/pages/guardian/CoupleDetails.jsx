import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Calendar,
  FileText,
  Edit3,
  Save,
  Plus,
  CheckCircle2,
  AlertTriangle,
  PhoneCall,
  CheckSquare,
  Sparkles,
  X,
} from 'lucide-react';
import Button from '../../components/ui/Button';
import CaseStatusBadge from '../../components/guardian/CaseStatusBadge';
import ConfirmationModal from '../../components/guardian/ConfirmationModal';
import RelationshipTimeline from '../../components/guardian/RelationshipTimeline';
import ReportHistoryTable from '../../components/guardian/ReportHistoryTable';
import EmptyState from '../../components/guardian/EmptyState';
import { useGuardian } from '../../context/GuardianContext';

export default function CoupleDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    couples,
    reports,
    addCoupleNote,
    editCoupleNote,
    updateFollowUp,
    contactCouple,
    completeAssignment,
  } = useGuardian();

  const couple = couples.find((c) => c.id === id);

  const [newNote, setNewNote] = useState('');
  const [editingNoteId, setEditingNoteId] = useState(null);
  const [editingNoteText, setEditingNoteText] = useState('');
  const [followUpDate, setFollowUpDate] = useState(couple?.nextFollowUpDate || '');
  const [followUpStatus, setFollowUpStatus] = useState(couple?.followUpStatus || 'Scheduled');
  const [caseStatusUpdate, setCaseStatusUpdate] = useState(couple?.caseStatus || 'Counselling In Progress');
  const [selectedReport, setSelectedReport] = useState(null);
  const [savedToast, setSavedToast] = useState('');

  useEffect(() => {
    if (couple) {
      setFollowUpDate(couple.nextFollowUpDate || '');
      setFollowUpStatus(couple.followUpStatus || 'Scheduled');
      setCaseStatusUpdate(couple.caseStatus || 'Counselling In Progress');
    }
  }, [couple?.id, couple?.nextFollowUpDate, couple?.followUpStatus, couple?.caseStatus]);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactMethod, setContactMethod] = useState('Video Call');
  const [contactSummary, setContactSummary] = useState('');
  const [completeModalOpen, setCompleteModalOpen] = useState(false);

  if (!couple) {
    return (
      <EmptyState
        title="Couple Record Not Found"
        message="This couple ID is not currently in your active Guardian assignments."
        action={
          <Button to="/guardian/couples" variant="primary" size="sm">
            Back to My Couples
          </Button>
        }
      />
    );
  }

  const coupleReports = reports.filter((r) => r.coupleId === couple.id);

  const handleAddNote = (e) => {
    e.preventDefault();
    if (newNote.trim().length < 5) return;
    addCoupleNote(couple.id, newNote);
    setNewNote('');
  };

  const handleSaveFollowUp = (e) => {
    e.preventDefault();
    if (!followUpDate) return;
    updateFollowUp(couple.id, followUpDate, followUpStatus, caseStatusUpdate);
    setSavedToast('Follow-up schedule & contact status updated locally.');
    setTimeout(() => setSavedToast(''), 3500);
  };

  const handleLogContact = (e) => {
    e.preventDefault();
    contactCouple(couple.id, { method: contactMethod, summary: contactSummary });
    setContactOpen(false);
    setContactSummary('');
    setSavedToast(`Couple contact logged (${contactMethod}) in Timeline & Guardian Notes.`);
    setTimeout(() => setSavedToast(''), 3500);
  };

  const handleConfirmComplete = (reason) => {
    completeAssignment(couple.id, reason);
    setCompleteModalOpen(false);
    setSavedToast(`Assignment ${couple.assignmentId} marked Completed and archived.`);
    setTimeout(() => setSavedToast(''), 4000);
  };

  return (
    <div className="gdn-page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
        <Button to="/guardian/couples" variant="outline" size="sm" icon={ArrowLeft} iconPosition="left">
          Back to My Couples
        </Button>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <Button
            variant="outline"
            size="sm"
            icon={PhoneCall}
            iconPosition="left"
            onClick={() => setContactOpen((v) => !v)}
          >
            Contact Couple
          </Button>
          <Button
            variant="gold"
            size="sm"
            icon={FileText}
            iconPosition="left"
            onClick={() => navigate(`/guardian/reports?couple=${couple.id}`)}
          >
            Submit Report
          </Button>
          <Button
            variant="outline"
            size="sm"
            icon={AlertTriangle}
            iconPosition="left"
            onClick={() => navigate(`/guardian/escalations?couple=${couple.id}`)}
          >
            Escalate
          </Button>
          {couple.caseStatus !== 'Completed' && (
            <Button
              variant="primary"
              size="sm"
              icon={CheckSquare}
              iconPosition="left"
              onClick={() => setCompleteModalOpen(true)}
            >
              Complete Assignment
            </Button>
          )}
        </div>
      </div>

      {contactOpen && (
        <section className="gdn-card" style={{ borderColor: 'var(--color-champagne-gold)' }}>
          <div className="gdn-card__header">
            <h3 className="gdn-card__title">
              <PhoneCall size={18} /> Log Couple Contact ({couple.coupleNames})
            </h3>
          </div>
          <form onSubmit={handleLogContact} className="gdn-form-grid">
            <div className="gdn-field">
              <label htmlFor="cd-contact-method">Contact Method</label>
              <select
                id="cd-contact-method"
                value={contactMethod}
                onChange={(e) => setContactMethod(e.target.value)}
              >
                <option value="Video Call">Video Call</option>
                <option value="Phone Call">Phone Call</option>
                <option value="In Person">In Person</option>
                <option value="Joint Family Call">Joint Family Call</option>
              </select>
            </div>
            <div className="gdn-field gdn-field--full">
              <label htmlFor="cd-contact-summary">Session Summary / Outcome</label>
              <input
                id="cd-contact-summary"
                type="text"
                value={contactSummary}
                onChange={(e) => setContactSummary(e.target.value)}
                placeholder="e.g., Both partners confirmed alignment timeline and family introductions."
              />
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <Button type="submit" variant="gold" size="sm">Save Contact Log</Button>
              <Button type="button" variant="ghost" size="sm" onClick={() => setContactOpen(false)}>Cancel</Button>
            </div>
          </form>
        </section>
      )}

      {/* A. Couple Overview */}
      <section className="gdn-card">
        <div className="gdn-card__header">
          <div>
            <span className="gdn-badge gdn-badge--gold" style={{ marginBottom: '0.4rem' }}>
              {couple.assignmentId} • {couple.caseId}
            </span>
            <h2 style={{ fontSize: '1.55rem' }}>{couple.coupleNames}</h2>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <CaseStatusBadge status={couple.assignmentStatus} />
            <CaseStatusBadge status={couple.caseStatus} />
          </div>
        </div>

        <div className="gdn-split-grid">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            {[couple.partnerA, couple.partnerB].map((partner) => (
              <div
                key={partner.name}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.85rem',
                  padding: '0.85rem',
                  borderRadius: '12px',
                  backgroundColor: 'var(--bg-page)',
                  border: '1px solid var(--color-border-light)',
                }}
              >
                <img
                  src={partner.photo}
                  alt={partner.name}
                  style={{
                    width: 68,
                    height: 82,
                    borderRadius: '10px',
                    objectFit: 'cover',
                    objectPosition: 'center 20%',
                  }}
                />
                <div>
                  <strong style={{ display: 'block', color: 'var(--text-heading)' }}>
                    {partner.name}, {partner.age}
                  </strong>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block' }}>
                    {partner.occupation}
                  </span>
                  <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{partner.city}</span>
                </div>
              </div>
            ))}
          </div>

          {/* B. Contact Information */}
          <div
            style={{
              padding: '1rem',
              borderRadius: '12px',
              backgroundColor: 'var(--bg-page)',
              border: '1px solid var(--color-border-light)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.55rem',
              fontSize: '0.84rem',
            }}
          >
            <strong style={{ color: 'var(--text-heading)', fontSize: '0.92rem' }}>
              Contact Information (Demo Placeholders)
            </strong>
            <span>
              <MapPin size={13} style={{ display: 'inline', marginRight: 5, color: 'var(--color-champagne-gold)' }} />
              {couple.location} • Religion: <strong>{couple.religion || 'Hindu'}</strong>
            </span>
            <span>
              <Calendar size={13} style={{ display: 'inline', marginRight: 5, color: 'var(--color-champagne-gold)' }} />
              Matched: {couple.matchDate || couple.engagementDate} • Engaged: {couple.engagementDate} • Assigned: {couple.assignedDate}
            </span>
            <span>
              <Sparkles size={13} style={{ display: 'inline', marginRight: 5, color: 'var(--color-champagne-gold)' }} />
              Relationship Status: <strong>{couple.caseStatus}</strong>
            </span>
            <span>
              <Mail size={13} style={{ display: 'inline', marginRight: 5, color: 'var(--color-champagne-gold)' }} />
              {couple.partnerA.email} / {couple.partnerB.email}
            </span>
            <span>
              <Phone size={13} style={{ display: 'inline', marginRight: 5, color: 'var(--color-champagne-gold)' }} />
              {couple.partnerA.phone} • {couple.partnerB.phone}
            </span>
          </div>
        </div>
      </section>

      {/* C. Relationship Progress & E. Follow-up Management */}
      <div className="gdn-split-grid">
        <section className="gdn-card">
          <div className="gdn-card__header">
            <h3 className="gdn-card__title">Relationship Progress Timeline</h3>
          </div>
          <RelationshipTimeline steps={couple.timeline} />
        </section>

        <section className="gdn-card">
          <div className="gdn-card__header">
            <h3 className="gdn-card__title">Follow-up Management</h3>
          </div>

          {savedToast && (
            <div className="gdn-toast" role="status" style={{ marginBottom: '0.9rem' }}>
              <CheckCircle2 size={16} />
              <span>{savedToast}</span>
            </div>
          )}

          <form onSubmit={handleSaveFollowUp} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div className="gdn-field">
              <label htmlFor="fu-date">Next Follow-up Date</label>
              <input
                id="fu-date"
                type="date"
                value={followUpDate}
                onChange={(e) => setFollowUpDate(e.target.value)}
              />
            </div>

            <div className="gdn-field">
              <label htmlFor="fu-status">Follow-up Reminder / Status</label>
              <input
                id="fu-status"
                type="text"
                value={followUpStatus}
                onChange={(e) => setFollowUpStatus(e.target.value)}
                placeholder="e.g., Family Call Scheduled"
              />
            </div>

            <div className="gdn-field">
              <label htmlFor="fu-case">Update Case Progress Stage</label>
              <select
                id="fu-case"
                value={caseStatusUpdate}
                onChange={(e) => setCaseStatusUpdate(e.target.value)}
              >
                <option value="Newly Accepted">Newly Accepted</option>
                <option value="Contact Pending">Contact Pending</option>
                <option value="Contacted">Contacted</option>
                <option value="Counselling In Progress">Counselling In Progress</option>
                <option value="Report Pending">Report Pending</option>
                <option value="Under Verification">Under Verification</option>
              </select>
            </div>

            <Button type="submit" variant="primary" size="sm" icon={Save} iconPosition="left">
              Save Follow-up Reminder
            </Button>
          </form>
        </section>
      </div>

      {/* D. Guardian Notes */}
      <section className="gdn-card">
        <div className="gdn-card__header">
          <h3 className="gdn-card__title">Guardian Notes ({couple.notes.length})</h3>
        </div>

        <form onSubmit={handleAddNote} style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', marginBottom: '1rem' }}>
          <input
            type="text"
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="Add a counselling observation or follow-up note..."
            style={{
              flex: '1 1 200px',
              minWidth: 0,
              padding: '0.6rem 0.9rem',
              borderRadius: '8px',
              border: '1px solid var(--color-border-light)',
              backgroundColor: 'var(--bg-input)',
              color: 'var(--text-primary)',
            }}
          />
          <Button type="submit" variant="gold" size="sm" icon={Plus} iconPosition="left">
            Add Note
          </Button>
        </form>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          {couple.notes.map((note) => (
            <div
              key={note.id}
              style={{
                padding: '0.85rem 1rem',
                borderRadius: '10px',
                backgroundColor: 'var(--bg-page)',
                border: '1px solid var(--color-border-light)',
              }}
            >
              {editingNoteId === note.id ? (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <input
                    type="text"
                    value={editingNoteText}
                    onChange={(e) => setEditingNoteText(e.target.value)}
                    style={{
                      flex: '1 1 180px',
                      minWidth: 0,
                      padding: '0.5rem 0.75rem',
                      borderRadius: '6px',
                      border: '1px solid var(--color-champagne-gold)',
                      backgroundColor: 'var(--bg-surface)',
                      color: 'var(--text-primary)',
                    }}
                  />
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      if (editingNoteText.trim()) {
                        editCoupleNote(couple.id, note.id, editingNoteText);
                      }
                      setEditingNoteId(null);
                    }}
                  >
                    Save
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => setEditingNoteId(null)}>
                    Cancel
                  </Button>
                </div>
              ) : (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <div>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-primary)' }}>{note.text}</p>
                      <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                      Created {note.createdAt || note.date}
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={Edit3}
                    iconPosition="left"
                    onClick={() => {
                      setEditingNoteId(note.id);
                      setEditingNoteText(note.text);
                    }}
                  >
                    Edit
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* F. Reports History */}
      <section className="gdn-card" id="reports-history">
        <div className="gdn-card__header">
          <h3 className="gdn-card__title">Previous Reports &amp; History ({coupleReports.length})</h3>
        </div>
        <ReportHistoryTable reports={coupleReports} onSelectReport={setSelectedReport} />
      </section>

      {selectedReport && (
        <div className="gdn-modal-backdrop" role="dialog" aria-modal="true" onClick={() => setSelectedReport(null)}>
          <div className="gdn-modal" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.9rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                <span className="gdn-badge gdn-badge--gold">{selectedReport.id}</span>
                <CaseStatusBadge status={selectedReport.status} />
              </div>
              <button type="button" onClick={() => setSelectedReport(null)} aria-label="Close report">
                <X size={18} />
              </button>
            </div>
            <h3 style={{ fontSize: '1.3rem', marginBottom: '0.25rem' }}>{selectedReport.coupleNames}</h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
              {selectedReport.assignmentId} • Submitted {selectedReport.submittedDate} • {selectedReport.contactMethod} ({selectedReport.contactDate})
            </p>
            <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <p><strong>Recommendation:</strong> {selectedReport.recommendation}</p>
              <p><strong>Observations:</strong> {selectedReport.observations}</p>
              {selectedReport.counsellingDetails && <p><strong>Counselling Details:</strong> {selectedReport.counsellingDetails}</p>}
              {selectedReport.concernsRisks && <p><strong>Concerns &amp; Risks:</strong> {selectedReport.concernsRisks}</p>}
              {selectedReport.recommendationsText && <p><strong>Recommendations Summary:</strong> {selectedReport.recommendationsText}</p>}
            </div>
          </div>
        </div>
      )}

      <ConfirmationModal
        open={completeModalOpen}
        title={`Complete Assignment ${couple.assignmentId}?`}
        message={`Marking ${couple.coupleNames} as Completed archives the case to Completed Cases and updates shared status cleanly.`}
        confirmLabel="Confirm Complete Assignment"
        requireReason={false}
        onConfirm={handleConfirmComplete}
        onCancel={() => setCompleteModalOpen(false)}
      />
    </div>
  );
}
