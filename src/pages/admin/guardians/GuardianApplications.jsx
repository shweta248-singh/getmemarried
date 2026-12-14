import { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ClipboardList,
  Clock,
  ExternalLink,
  Eye,
  FileCheck,
  HelpCircle,
  Search,
  UserCheck,
  X,
  XCircle,
} from 'lucide-react';
import Button from '../../../components/ui/Button';
import AdminStatusBadge from '../components/AdminStatusBadge';
import { useAdmin } from '../context/AdminContext';

const STATUS_LABELS = {
  PENDING: 'Pending',
  UNDER_REVIEW: 'Under Review',
  APPROVED: 'Approved',
  REJECTED: 'Rejected',
  NEED_MORE_INFORMATION: 'Need More Information',
};

const FILTER_OPTIONS = [
  { value: 'ALL', label: 'All Applications' },
  { value: 'PENDING', label: 'Pending' },
  { value: 'UNDER_REVIEW', label: 'Under Review' },
  { value: 'NEED_MORE_INFORMATION', label: 'Need More Info' },
  { value: 'APPROVED', label: 'Approved' },
  { value: 'REJECTED', label: 'Rejected' },
];

export default function GuardianApplications() {
  const { loadGuardianApplications, updateGuardianApplicationStatus } = useAdmin();

  const [applications, setApplications] = useState([]);
  const [summary, setSummary] = useState({
    total: 0,
    pending: 0,
    underReview: 0,
    approved: 0,
    rejected: 0,
    needMoreInformation: 0,
  });
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);

  const [loadingList, setLoadingList] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [toast, setToast] = useState('');

  const [selectedApp, setSelectedApp] = useState(null);
  const [decisionModal, setDecisionModal] = useState(null);
  const [remarksInput, setRemarksInput] = useState('');
  const [modalError, setModalError] = useState('');
  const [submittingAction, setSubmittingAction] = useState(false);

  const fetchList = useCallback(async () => {
    setLoadingList(true);
    setErrorMsg('');
    try {
      const data = await loadGuardianApplications({
        status: statusFilter,
        search: searchQuery,
        page,
        limit: 12,
      });
      setApplications(data?.applications || []);
      setSummary(
        data?.summary || {
          total: 0,
          pending: 0,
          underReview: 0,
          approved: 0,
          rejected: 0,
          needMoreInformation: 0,
        }
      );
      setPagination(data?.pagination || { page: 1, totalPages: 1, total: 0 });
    } catch (err) {
      setErrorMsg(err?.message || 'Unable to load Guardian applications.');
    } finally {
      setLoadingList(false);
    }
  }, [loadGuardianApplications, page, searchQuery, statusFilter]);

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    setSearchQuery(searchInput.trim());
  };

  const openDecision = (application, targetStatus) => {
    setDecisionModal({ application, targetStatus });
    setRemarksInput('');
    setModalError('');
  };

  const handleConfirmDecision = async (e) => {
    e.preventDefault();
    if (!decisionModal) return;
    const { application, targetStatus } = decisionModal;
    const trimmedRemarks = remarksInput.trim();

    if (
      ['REJECTED', 'NEED_MORE_INFORMATION'].includes(targetStatus) &&
      trimmedRemarks.length < 3
    ) {
      setModalError('Please enter clear remarks or instructions before proceeding.');
      return;
    }

    setSubmittingAction(true);
    setModalError('');
    try {
      const res = await updateGuardianApplicationStatus(application.id, {
        status: targetStatus,
        adminRemarks: trimmedRemarks,
      });
      const updated = res?.application;
      if (updated && selectedApp?.id === updated.id) {
        setSelectedApp(updated);
      }
      setDecisionModal(null);
      setToast(res?.message || `Application ${application.applicationReferenceId} updated.`);
      setTimeout(() => setToast(''), 5000);
      await fetchList();
    } catch (err) {
      setModalError(err?.message || 'Failed to update Guardian application status.');
    } finally {
      setSubmittingAction(false);
    }
  };

  const getBadgeLabel = (app) => {
    if (app.status === 'APPROVED' && app.accountActivated) return 'Activated';
    return STATUS_LABELS[app.status] || app.status;
  };

  const formatDate = (value) => {
    if (!value) return '—';
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return '—';
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  return (
    <div className="gdn-page">
      {toast && (
        <div className="gdn-toast" role="status">
          <CheckCircle2 size={17} /> <span>{toast}</span>
        </div>
      )}

      {errorMsg && (
        <div className="auth-alert auth-alert--error" role="alert" style={{ marginBottom: '0.85rem' }}>
          <AlertCircle size={17} /> <span>{errorMsg}</span>
        </div>
      )}

      {/* Summary KPI Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '0.85rem',
          marginBottom: '1rem',
        }}
      >
        <div className="gdn-stat-card">
          <span className="gdn-stat-card__label">Total Applications</span>
          <strong className="gdn-stat-card__value">{summary.total}</strong>
        </div>
        <div className="gdn-stat-card">
          <span className="gdn-stat-card__label">Pending Review</span>
          <strong className="gdn-stat-card__value">{summary.pending}</strong>
        </div>
        <div className="gdn-stat-card">
          <span className="gdn-stat-card__label">Under Review</span>
          <strong className="gdn-stat-card__value">{summary.underReview}</strong>
        </div>
        <div className="gdn-stat-card">
          <span className="gdn-stat-card__label">More Info Requested</span>
          <strong className="gdn-stat-card__value">{summary.needMoreInformation}</strong>
        </div>
        <div className="gdn-stat-card">
          <span className="gdn-stat-card__label">Approved</span>
          <strong className="gdn-stat-card__value">{summary.approved}</strong>
        </div>
        <div className="gdn-stat-card">
          <span className="gdn-stat-card__label">Rejected</span>
          <strong className="gdn-stat-card__value">{summary.rejected}</strong>
        </div>
      </div>

      {/* Main Applications Table */}
      <section className="gdn-card">
        <div
          className="gdn-card__header"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.85rem',
          }}
        >
          <div>
            <h2 className="gdn-card__title">
              <FileCheck size={19} /> Guardian Recruitment Applications ({pagination.total})
            </h2>
            <p className="gdn-card__subtitle">
              Review public &ldquo;Join Our Guardian Team&rdquo; applicants. Approving an applicant
              dispatches a single-use email OTP activation link.
            </p>
          </div>

          <form
            onSubmit={handleSearchSubmit}
            style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}
          >
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              aria-label="Filter applications by status"
              style={{
                padding: '0.45rem 0.7rem',
                borderRadius: '8px',
                border: '1px solid var(--color-border-light)',
                fontSize: '0.85rem',
              }}
            >
              {FILTER_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search name, email, city, ref..."
                style={{
                  padding: '0.45rem 0.7rem',
                  borderRadius: '8px',
                  border: '1px solid var(--color-border-light)',
                  fontSize: '0.85rem',
                  flex: '1 1 180px',
                  minWidth: 0,
                  maxWidth: '100%',
                }}
              />
              <Button type="submit" variant="outline" size="sm" icon={Search}>
                Search
              </Button>
            </div>
          </form>
        </div>

        <div className="gdn-table-wrap">
          <table className="gdn-table">
            <thead>
              <tr>
                <th>Applicant &amp; Ref</th>
                <th>Contact &amp; Location</th>
                <th>Qualification &amp; Languages</th>
                <th>Applied Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loadingList ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: '1.5rem' }}>
                    Loading Guardian applications...
                  </td>
                </tr>
              ) : applications.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: '1.5rem', color: 'var(--text-muted)' }}>
                    No Guardian applications match the selected filter.
                  </td>
                </tr>
              ) : (
                applications.map((app) => {
                  const isLocked = Boolean(app.accountActivated || app.linkedUser);
                  return (
                    <tr key={app.id}>
                      <td>
                        <div className="adm-cell-stack">
                          <strong>{app.applicantName}</strong>
                          <span className="adm-cell-sub">{app.applicationReferenceId}</span>
                        </div>
                      </td>
                      <td>
                        <div className="adm-cell-stack">
                          <span>{app.email}</span>
                          <span className="adm-cell-sub">
                            {app.phone} • {app.location}
                          </span>
                        </div>
                      </td>
                      <td>
                        <div className="adm-cell-stack">
                          <span>{app.qualification}</span>
                          <span className="adm-cell-sub">
                            {app.experience} • {(app.languages || []).join(', ')}
                          </span>
                        </div>
                      </td>
                      <td>{formatDate(app.createdAt)}</td>
                      <td>
                        <div className="adm-cell-stack">
                          <AdminStatusBadge status={getBadgeLabel(app)} />
                          {app.linkedUser?.staffCode && (
                            <span className="adm-cell-sub">{app.linkedUser.staffCode}</span>
                          )}
                        </div>
                      </td>
                      <td>
                        <div className="adm-actions-row">
                          <Button
                            variant="outline"
                            size="sm"
                            icon={Eye}
                            onClick={() => setSelectedApp(app)}
                          >
                            View
                          </Button>
                          {!isLocked && app.status !== 'APPROVED' && (
                            <Button
                              variant="gold"
                              size="sm"
                              icon={UserCheck}
                              onClick={() => openDecision(app, 'APPROVED')}
                            >
                              Approve
                            </Button>
                          )}
                          {!isLocked && app.status === 'PENDING' && (
                            <Button
                              variant="outline"
                              size="sm"
                              icon={Clock}
                              onClick={() => openDecision(app, 'UNDER_REVIEW')}
                            >
                              Review
                            </Button>
                          )}
                          {!isLocked && app.status !== 'REJECTED' && (
                            <Button
                              variant="outline"
                              size="sm"
                              icon={HelpCircle}
                              onClick={() => openDecision(app, 'NEED_MORE_INFORMATION')}
                            >
                              More Info
                            </Button>
                          )}
                          {!isLocked && app.status !== 'REJECTED' && (
                            <Button
                              variant="outline"
                              size="sm"
                              icon={XCircle}
                              onClick={() => openDecision(app, 'REJECTED')}
                            >
                              Reject
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {pagination.totalPages > 1 && (
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: '1rem',
              fontSize: '0.85rem',
            }}
          >
            <span>
              Page {pagination.page} of {pagination.totalPages} ({pagination.total} applications)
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
                disabled={page >= pagination.totalPages}
                onClick={() => setPage((p) => p + 1)}
              >
                Next
              </Button>
            </div>
          </div>
        )}
      </section>

      {/* Application Detail Modal */}
      {selectedApp && (
        <div
          className="gdn-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedApp(null)}
        >
          <div
            className="gdn-modal"
            style={{ maxWidth: '680px', maxHeight: '88vh', overflowY: 'auto' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '0.9rem',
              }}
            >
              <div>
                <span className="gdn-badge gdn-badge--gold">
                  {selectedApp.applicationReferenceId}
                </span>
                <h3 style={{ fontSize: '1.3rem', marginTop: '0.3rem' }}>
                  {selectedApp.applicantName}
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  {selectedApp.email} • {selectedApp.phone} • {selectedApp.location}
                </p>
              </div>
              <button type="button" onClick={() => setSelectedApp(null)} aria-label="Close">
                <X size={18} />
              </button>
            </div>

            <div className="vrf-report-box" style={{ marginBottom: '0.9rem', display: 'grid', gap: '0.45rem' }}>
              <div>
                <strong>Status:</strong> <AdminStatusBadge status={getBadgeLabel(selectedApp)} />
              </div>
              <div>
                <strong>Qualification:</strong> {selectedApp.qualification}
              </div>
              <div>
                <strong>Professional Experience:</strong> {selectedApp.experience}
              </div>
              <div>
                <strong>Languages Known:</strong> {(selectedApp.languages || []).join(', ')}
              </div>
              {selectedApp.religion && (
                <div>
                  <strong>Community / Cultural Familiarity:</strong> {selectedApp.religion}
                </div>
              )}
              <div>
                <strong>Counselling &amp; Guidance Experience:</strong>
                <p style={{ marginTop: '0.2rem', color: 'var(--text-secondary)' }}>
                  {selectedApp.counsellingExperience}
                </p>
              </div>
              <div>
                <strong>Motivation to Become a Guardian:</strong>
                <p style={{ marginTop: '0.2rem', color: 'var(--text-secondary)' }}>
                  {selectedApp.motivation}
                </p>
              </div>
              {selectedApp.resumeUrl && (
                <div>
                  <strong>Uploaded Resume / Certificate:</strong>{' '}
                  <a
                    href={selectedApp.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{ inlineSize: 'auto', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
                  >
                    View Document <ExternalLink size={14} />
                  </a>
                </div>
              )}
              {selectedApp.adminRemarks && (
                <div>
                  <strong>Admin Remarks:</strong> {selectedApp.adminRemarks}
                </div>
              )}
              {selectedApp.applicantResponse && (
                <div>
                  <strong>Applicant Additional Info Response:</strong> {selectedApp.applicantResponse}
                </div>
              )}
            </div>

            {selectedApp.history?.length > 0 && (
              <div style={{ marginBottom: '1rem' }}>
                <h4 style={{ fontSize: '0.92rem', marginBottom: '0.45rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <ClipboardList size={15} /> Application Review Timeline
                </h4>
                <div style={{ display: 'grid', gap: '0.4rem', fontSize: '0.82rem' }}>
                  {selectedApp.history.map((item, idx) => (
                    <div
                      key={`${item.action}-${idx}`}
                      style={{
                        padding: '0.5rem 0.65rem',
                        borderRadius: '8px',
                        background: 'var(--bg-surface)',
                        border: '1px solid var(--color-border-light)',
                      }}
                    >
                      <strong>{item.action}</strong> ({item.toStatus}) — {item.actorName || 'System'}{' '}
                      • {formatDate(item.createdAt)}
                      {item.note ? <div style={{ color: 'var(--text-secondary)' }}>{item.note}</div> : null}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', flexWrap: 'wrap' }}>
              {!selectedApp.accountActivated && !selectedApp.linkedUser && (
                <>
                  {selectedApp.status !== 'APPROVED' && (
                    <Button
                      variant="gold"
                      size="sm"
                      icon={UserCheck}
                      onClick={() => openDecision(selectedApp, 'APPROVED')}
                    >
                      Approve &amp; Send Activation Email
                    </Button>
                  )}
                  {selectedApp.status !== 'REJECTED' && (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        icon={HelpCircle}
                        onClick={() => openDecision(selectedApp, 'NEED_MORE_INFORMATION')}
                      >
                        Request More Info
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        icon={XCircle}
                        onClick={() => openDecision(selectedApp, 'REJECTED')}
                      >
                        Reject
                      </Button>
                    </>
                  )}
                </>
              )}
              <Button variant="outline" size="sm" onClick={() => setSelectedApp(null)}>
                Close
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {decisionModal && (
        <div
          className="gdn-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => !submittingAction && setDecisionModal(null)}
        >
          <div className="gdn-modal" style={{ maxWidth: '500px' }} onClick={(e) => e.stopPropagation()}>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.4rem' }}>
              {decisionModal.targetStatus === 'APPROVED'
                ? 'Approve Guardian Application?'
                : decisionModal.targetStatus === 'REJECTED'
                  ? 'Reject Guardian Application?'
                  : decisionModal.targetStatus === 'NEED_MORE_INFORMATION'
                    ? 'Request Additional Information?'
                    : 'Mark Application Under Review?'}
            </h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: '0.85rem' }}>
              Applicant: <strong>{decisionModal.application.applicantName}</strong> (
              {decisionModal.application.applicationReferenceId}).{' '}
              {decisionModal.targetStatus === 'APPROVED'
                ? 'This will generate a single-use cryptographic activation link and email it so the Guardian can verify their email OTP and set a password.'
                : decisionModal.targetStatus === 'REJECTED'
                  ? 'This will revoke any pending activation token and email a polite rejection decision.'
                  : decisionModal.targetStatus === 'NEED_MORE_INFORMATION'
                    ? 'This will email the applicant with your instructions and a link to submit additional details.'
                    : 'This moves the application into active review status.'}
            </p>

            {modalError && (
              <div className="auth-alert auth-alert--error" role="alert" style={{ marginBottom: '0.75rem' }}>
                <AlertCircle size={16} /> <span>{modalError}</span>
              </div>
            )}

            <form onSubmit={handleConfirmDecision}>
              <div className="gdn-field" style={{ marginBottom: '0.9rem' }}>
                <label htmlFor="adm-app-remarks">
                  Admin Remarks / Feedback{' '}
                  {['REJECTED', 'NEED_MORE_INFORMATION'].includes(decisionModal.targetStatus)
                    ? '(Required) *'
                    : '(Optional)'}
                </label>
                <textarea
                  id="adm-app-remarks"
                  rows={3}
                  value={remarksInput}
                  onChange={(e) => setRemarksInput(e.target.value)}
                  placeholder={
                    decisionModal.targetStatus === 'NEED_MORE_INFORMATION'
                      ? 'Specify what certificates, references, or details the applicant should provide...'
                      : 'Add reviewer notes or decision reason...'
                  }
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem' }}>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={submittingAction}
                  onClick={() => setDecisionModal(null)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant={decisionModal.targetStatus === 'APPROVED' ? 'gold' : 'primary'}
                  size="sm"
                  loading={submittingAction}
                >
                  Confirm {STATUS_LABELS[decisionModal.targetStatus]}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
