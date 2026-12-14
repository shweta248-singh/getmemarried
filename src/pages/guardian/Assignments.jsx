import { useMemo, useState } from 'react';
import { ClipboardList, CheckCircle2, X, MapPin, Calendar } from 'lucide-react';
import Button from '../../components/ui/Button';
import AssignmentCard from '../../components/guardian/AssignmentCard';
import CaseStatusBadge from '../../components/guardian/CaseStatusBadge';
import ConfirmationModal from '../../components/guardian/ConfirmationModal';
import EmptyState from '../../components/guardian/EmptyState';
import { useGuardian } from '../../context/GuardianContext';

const PAGE_SIZE = 4;

export default function Assignments() {
  const {
    assignments,
    globalSearchQuery,
    setGlobalSearchQuery,
    acceptAssignment,
    declineAssignment,
  } = useGuardian();

  const [statusFilter, setStatusFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('');
  const [localSearch, setLocalSearch] = useState('');
  const [page, setPage] = useState(1);
  const [viewItem, setViewItem] = useState(null);
  const [declineTarget, setDeclineTarget] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [actionError, setActionError] = useState('');

  const query = (localSearch || globalSearchQuery).trim().toLowerCase();

  const filtered = useMemo(() => {
    return assignments.filter((a) => {
      if (statusFilter !== 'All' && a.status !== statusFilter) return false;
      if (dateFilter && a.assignedDate !== dateFilter) return false;
      if (query) {
        const hay = `${a.id} ${a.coupleNames} ${a.location} ${a.caseDescription}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });
  }, [assignments, statusFilter, dateFilter, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const handleAccept = async (id) => {
    setActionError('');
    try {
      await acceptAssignment(id);
      setViewItem(null);
      setFeedback(`Assignment ${id} accepted and added to My Couples & Active Cases.`);
      setTimeout(() => setFeedback(''), 4500);
    } catch (err) {
      setActionError(err?.message || 'Unable to accept this assignment.');
    }
  };

  const handleConfirmDecline = async (reason) => {
    if (!declineTarget) return;
    setActionError('');
    try {
      await declineAssignment(declineTarget.id, reason);
      setFeedback(
        `Assignment ${declineTarget.id} declined and routed for reallocation to another eligible Guardian.`
      );
      setDeclineTarget(null);
      setViewItem(null);
      setTimeout(() => setFeedback(''), 4500);
    } catch (err) {
      setActionError(err?.message || 'Unable to decline this assignment.');
      setDeclineTarget(null);
    }
  };

  return (
    <div className="gdn-page">
      <section className="gdn-card">
        <div className="gdn-card__header">
          <div>
            <h2 className="gdn-card__title">
              <ClipboardList size={19} /> New &amp; Recent Assignments ({filtered.length})
            </h2>
            <p className="gdn-card__subtitle">
              Review engaged couples assigned to you. Accepting moves the couple to My Couples and Active Cases.
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setStatusFilter('All');
              setDateFilter('');
              setLocalSearch('');
              setGlobalSearchQuery('');
              setPage(1);
            }}
          >
            Reset Filters
          </Button>
        </div>

        <div className="gdn-form-grid dater-form-grid--3">
          <div className="gdn-field">
            <label htmlFor="asn-search">Search Assignments</label>
            <input
              id="asn-search"
              type="search"
              value={localSearch}
              onChange={(e) => {
                setLocalSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Assignment ID, couple, city..."
            />
          </div>

          <div className="gdn-field">
            <label htmlFor="asn-status">Status Filter</label>
            <select
              id="asn-status"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
            >
              <option value="All">All Statuses</option>
              <option value="New">New</option>
              <option value="Pending">Pending</option>
              <option value="Accepted">Accepted</option>
              <option value="Declined">Declined</option>
            </select>
          </div>

          <div className="gdn-field">
            <label htmlFor="asn-date">Assigned Date</label>
            <input
              id="asn-date"
              type="date"
              value={dateFilter}
              onChange={(e) => {
                setDateFilter(e.target.value);
                setPage(1);
              }}
            />
          </div>
        </div>
      </section>

      {actionError && (
        <div className="gdn-alert gdn-alert--danger" role="alert" style={{ marginBottom: '0.75rem' }}>
          <span>{actionError}</span>
        </div>
      )}

      {feedback && (
        <div className="gdn-toast" role="status">
          <CheckCircle2 size={17} />
          <span>{feedback}</span>
        </div>
      )}

      {paginated.length === 0 ? (
        <EmptyState
          icon={ClipboardList}
          title="No Assignments Found"
          message="No assignments match your current search or status filters."
        />
      ) : (
        <>
          <div className="gdn-cards-grid">
            {paginated.map((asn) => (
              <AssignmentCard
                key={asn.id}
                assignment={asn}
                onView={setViewItem}
                onAccept={handleAccept}
                onDecline={setDeclineTarget}
              />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="gdn-pagination">
              <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                Page {currentPage} of {totalPages} ({filtered.length} total assignments)
              </span>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </>
      )}

      {/* View Assignment Modal */}
      {viewItem && (
        <div className="gdn-modal-backdrop" role="dialog" aria-modal="true" onClick={() => setViewItem(null)}>
          <div className="gdn-modal" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <span className="gdn-badge gdn-badge--gold">{viewItem.id}</span>
                <CaseStatusBadge status={viewItem.status} />
              </div>
              <button type="button" onClick={() => setViewItem(null)} aria-label="Close modal">
                <X size={18} />
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <div className="gdn-couple-avatars gdn-couple-avatars--lg">
                <img src={viewItem.partnerA.photo} alt={viewItem.partnerA.name} />
                <img src={viewItem.partnerB.photo} alt={viewItem.partnerB.name} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.35rem' }}>{viewItem.coupleNames}</h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  <MapPin size={13} style={{ display: 'inline', marginRight: 4 }} />
                  {viewItem.location}
                </p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 210px), 1fr))', gap: '0.75rem', marginBottom: '1rem' }}>
              {[viewItem.partnerA, viewItem.partnerB].map((p) => (
                <div
                  key={p.name}
                  style={{
                    padding: '0.75rem',
                    borderRadius: '10px',
                    backgroundColor: 'var(--bg-page)',
                    border: '1px solid var(--color-border-light)',
                    fontSize: '0.82rem',
                  }}
                >
                  <strong style={{ display: 'block', color: 'var(--text-heading)' }}>
                    {p.name}, {p.age}
                  </strong>
                  <span>{p.occupation}</span>
                  <span style={{ display: 'block', color: 'var(--text-muted)' }}>{p.city}</span>
                </div>
              ))}
            </div>

            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '0.85rem' }}>
              {viewItem.caseDescription}
            </p>

            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', gap: '1rem', marginBottom: '1.1rem' }}>
              <span>
                <Calendar size={13} style={{ display: 'inline', marginRight: 4 }} />
                Engaged: {viewItem.engagementDate}
              </span>
              <span>Assigned: {viewItem.assignedDate}</span>
            </div>

            {viewItem.declineReason && (
              <p style={{ fontSize: '0.82rem', color: 'var(--color-error)', marginBottom: '1rem' }}>
                Decline Reason: {viewItem.declineReason}
              </p>
            )}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', justifyContent: 'flex-end' }}>
              {(viewItem.status === 'New' || viewItem.status === 'Pending') && (
                <>
                  <Button variant="gold" size="sm" onClick={() => handleAccept(viewItem.id)}>
                    Accept Assignment
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setDeclineTarget(viewItem)}>
                    Decline Assignment
                  </Button>
                </>
              )}
              <Button variant="ghost" size="sm" onClick={() => setViewItem(null)}>
                Close
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Decline Confirmation Modal with Mandatory Reason */}
      <ConfirmationModal
        open={Boolean(declineTarget)}
        title={`Decline ${declineTarget?.id}?`}
        message={`Please provide a brief reason for declining the assignment for ${declineTarget?.coupleNames}.`}
        confirmLabel="Confirm Decline"
        variant="danger"
        requireReason
        reasonLabel="Decline Reason *"
        reasonPlaceholder="e.g., Schedule conflict or specialization mismatch..."
        onConfirm={handleConfirmDecline}
        onCancel={() => setDeclineTarget(null)}
      />
    </div>
  );
}
