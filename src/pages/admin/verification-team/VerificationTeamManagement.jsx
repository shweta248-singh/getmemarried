import { useState } from 'react';
import {
  ShieldCheck,
  UserPlus,
  Ban,
  RotateCcw,
  Eye,
  Mail,
  X,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import Button from '../../../components/ui/Button';
import AdminStatusBadge from '../components/AdminStatusBadge';
import AdminActionModal from '../components/AdminActionModal';
import { useAdmin } from '../context/AdminContext';

const INITIAL_OFFICER_FORM = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  city: 'New Delhi',
  state: 'Delhi',
  department: 'Trust, Safety & Background Verification',
  title: 'Verification & Compliance Officer',
  experience: '6+ Years in Identity Verification & Case Auditing',
  certifications: 'Certified Fraud Examiner (CFE)',
  languages: 'English, Hindi',
};

export default function VerificationTeamManagement() {
  const {
    verificationData,
    changeUserStatus,
    provisionStaffAccount,
    resendStaffInvitation,
  } = useAdmin();

  const officers = verificationData.officers || [];

  const [inspectOfficer, setInspectOfficer] = useState(null);
  const [modalAction, setModalAction] = useState(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [form, setForm] = useState(INITIAL_OFFICER_FORM);
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [resendingId, setResendingId] = useState('');
  const [toast, setToast] = useState('');
  const [actionError, setActionError] = useState('');

  const handleOpenCreate = () => {
    setForm(INITIAL_OFFICER_FORM);
    setFormError('');
    setCreateOpen(true);
  };

  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (form.firstName.trim().length < 2 || form.lastName.trim().length < 2) {
      setFormError('First and last name must be at least 2 characters.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    const digits = form.phone.replace(/[\s\-().+]/g, '');
    if (!/^\d{8,15}$/.test(digits)) {
      setFormError('Please enter a valid phone number (8 to 15 digits).');
      return;
    }

    setSubmitting(true);
    try {
      const res = await provisionStaffAccount('VERIFICATION', {
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        city: form.city.trim(),
        state: form.state.trim(),
        department: form.department.trim(),
        title: form.title.trim(),
        experience: form.experience.trim(),
        certifications: form.certifications
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        languages: form.languages
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      });
      setCreateOpen(false);
      setActionError('');
      setToast(
        `Verification Officer invitation sent to ${form.email.trim()} (${res?.staff?.staffCode || 'Invited'}).`
      );
      setTimeout(() => setToast(''), 5000);
    } catch (err) {
      setFormError(err?.message || 'Unable to create Verification Officer invitation.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResendInvite = async (officer) => {
    setResendingId(officer.id);
    setActionError('');
    try {
      await resendStaffInvitation(officer.id);
      setToast(`Invitation email re-sent to ${officer.email}.`);
      setTimeout(() => setToast(''), 4500);
    } catch (err) {
      setActionError(err?.message || 'Unable to resend invitation right now.');
    } finally {
      setResendingId('');
    }
  };

  const getOfficerCaseStats = (officer) => {
    const linked = (verificationData.cases || []).filter(
      (c) => String(c.assignedOfficerId) === String(officer.id)
    );
    return {
      assigned: officer.activeCasesCount ?? linked.length,
      completed: officer.totalReviewedCount ?? linked.filter((c) => c.status === 'Approved' || c.status === 'Declined').length,
      approved: officer.approvedCasesCount ?? linked.filter((c) => c.status === 'Approved').length,
      flagged: officer.flaggedCasesCount ?? linked.filter((c) => c.status === 'Flagged').length,
      walletBalance: officer.availableBalance || 0,
      cases: linked,
    };
  };

  return (
    <div className="gdn-page">
      {toast && (
        <div className="gdn-toast" role="status">
          <CheckCircle2 size={17} /> <span>{toast}</span>
        </div>
      )}
      {actionError && (
        <div
          className="auth-alert auth-alert--error"
          role="alert"
          style={{ marginBottom: '0.75rem' }}
        >
          <AlertCircle size={17} /> <span>{actionError}</span>
        </div>
      )}

      <section className="gdn-card">
        <div
          className="gdn-card__header"
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}
        >
          <div>
            <h2 className="gdn-card__title">
              <ShieldCheck size={19} /> Verification Team Management ({officers.length})
            </h2>
            <p className="gdn-card__subtitle">
              Invite Verification Officers via single-use email links, manage portal status, and review case workload.
            </p>
          </div>
          <Button variant="gold" size="sm" icon={UserPlus} onClick={handleOpenCreate}>
            Create Verification Officer
          </Button>
        </div>

        <div className="gdn-table-wrap">
          <table className="gdn-table">
            <thead>
              <tr>
                <th>Officer</th>
                <th>Department &amp; Joined</th>
                <th>Workload</th>
                <th>Decisions</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {officers.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: '1.5rem', color: 'var(--text-muted)' }}>
                    No Verification Officers found. Click &ldquo;Create Verification Officer&rdquo; to invite one.
                  </td>
                </tr>
              ) : (
                officers.map((off) => {
                  const st = getOfficerCaseStats(off);
                  return (
                    <tr key={off.id}>
                      <td>
                        <div className="adm-cell-stack">
                          <strong>{off.fullName}</strong>
                          <span className="adm-cell-sub">
                            {off.staffCode || off.id} • {off.email}
                          </span>
                        </div>
                      </td>
                      <td>
                        <div className="adm-cell-stack">
                          <span>{off.department || 'Verification Unit'}</span>
                          <span className="adm-cell-sub">{off.registrationDate || off.invitedDate}</span>
                        </div>
                      </td>
                      <td>
                        <div className="adm-metrics-inline">
                          <span>Active: <strong>{st.assigned}</strong></span>
                          <span>Reviewed: <strong>{st.completed}</strong></span>
                        </div>
                      </td>
                      <td>
                        <div className="adm-metrics-inline">
                          <span>Approved: <strong>{st.approved}</strong></span>
                          <span>Flagged: <strong>{st.flagged}</strong></span>
                        </div>
                      </td>
                      <td>
                        <AdminStatusBadge status={off.status} />
                      </td>
                      <td>
                        <div className="adm-actions-row">
                          <Button
                            variant="outline"
                            size="sm"
                            icon={Eye}
                            onClick={() => setInspectOfficer({ user: off, st })}
                          >
                            Details
                          </Button>
                          {(off.status === 'Invited' || off.status === 'Pending Approval') && (
                            <Button
                              variant="gold"
                              size="sm"
                              icon={CheckCircle2}
                              onClick={() => setModalAction({ user: off, next: 'Active' })}
                            >
                              Approve
                            </Button>
                          )}
                          {off.status === 'Invited' && (
                            <Button
                              variant="outline"
                              size="sm"
                              icon={Mail}
                              loading={resendingId === off.id}
                              onClick={() => handleResendInvite(off)}
                            >
                              Resend Invite
                            </Button>
                          )}
                          {(off.status === 'Active' || off.status === 'Invited') && (
                            <Button
                              variant="outline"
                              size="sm"
                              icon={Ban}
                              onClick={() => setModalAction({ user: off, next: 'Suspended' })}
                            >
                              Suspend
                            </Button>
                          )}
                          {off.status === 'Suspended' && (
                            <Button
                              variant="gold"
                              size="sm"
                              icon={RotateCcw}
                              onClick={() => setModalAction({ user: off, next: 'Active' })}
                            >
                              Reactivate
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
      </section>

      {/* Create Verification Officer Modal */}
      {createOpen && (
        <div
          className="gdn-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => !submitting && setCreateOpen(false)}
        >
          <div className="gdn-modal" style={{ maxWidth: '580px' }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
              <div>
                <h3 style={{ fontSize: '1.25rem' }}>Invite New Verification Officer</h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                  Creates a VERIFICATION account in INVITED status and emails a single-use password setup link.
                </p>
              </div>
              <button type="button" onClick={() => !submitting && setCreateOpen(false)} aria-label="Close">
                <X size={18} />
              </button>
            </div>

            {formError && (
              <div className="auth-alert auth-alert--error" role="alert" style={{ marginBottom: '0.75rem' }}>
                <AlertCircle size={17} /> <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleCreateSubmit} className="gdn-form-grid" noValidate>
              <div className="gdn-field">
                <label htmlFor="vrf-first">First Name *</label>
                <input
                  id="vrf-first"
                  value={form.firstName}
                  onChange={(e) => setForm((p) => ({ ...p, firstName: e.target.value }))}
                  placeholder="e.g., Priya"
                />
              </div>
              <div className="gdn-field">
                <label htmlFor="vrf-last">Last Name *</label>
                <input
                  id="vrf-last"
                  value={form.lastName}
                  onChange={(e) => setForm((p) => ({ ...p, lastName: e.target.value }))}
                  placeholder="e.g., Narayanan"
                />
              </div>
              <div className="gdn-field">
                <label htmlFor="vrf-email">Official Email *</label>
                <input
                  id="vrf-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                  placeholder="officer.name@example.com"
                />
              </div>
              <div className="gdn-field">
                <label htmlFor="vrf-phone">Phone Number *</label>
                <input
                  id="vrf-phone"
                  value={form.phone}
                  onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                  placeholder="+91 98111 20410"
                />
              </div>
              <div className="gdn-field">
                <label htmlFor="vrf-dept">Department</label>
                <input
                  id="vrf-dept"
                  value={form.department}
                  onChange={(e) => setForm((p) => ({ ...p, department: e.target.value }))}
                />
              </div>
              <div className="gdn-field">
                <label htmlFor="vrf-city">City</label>
                <input
                  id="vrf-city"
                  value={form.city}
                  onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
                />
              </div>
              <div className="gdn-field">
                <label htmlFor="vrf-exp">Experience</label>
                <input
                  id="vrf-exp"
                  value={form.experience}
                  onChange={(e) => setForm((p) => ({ ...p, experience: e.target.value }))}
                />
              </div>
              <div className="gdn-field">
                <label htmlFor="vrf-cert">Certifications (comma-separated)</label>
                <input
                  id="vrf-cert"
                  value={form.certifications}
                  onChange={(e) => setForm((p) => ({ ...p, certifications: e.target.value }))}
                />
              </div>

              <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end', gap: '0.6rem', marginTop: '0.5rem' }}>
                <Button type="button" variant="outline" size="sm" disabled={submitting} onClick={() => setCreateOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="gold" size="sm" icon={Mail} loading={submitting}>
                  {submitting ? 'Sending Invitation...' : 'Create & Send Invitation'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {inspectOfficer && (
        <div className="gdn-modal-backdrop" role="dialog" aria-modal="true" onClick={() => setInspectOfficer(null)}>
          <div className="gdn-modal" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
              <div>
                <span className="gdn-badge gdn-badge--gold">{inspectOfficer.user.staffCode || inspectOfficer.user.id}</span>
                <h3 style={{ fontSize: '1.25rem', marginTop: '0.2rem' }}>{inspectOfficer.user.fullName} — Activity &amp; Onboarding</h3>
              </div>
              <button type="button" onClick={() => setInspectOfficer(null)} aria-label="Close">
                <X size={18} />
              </button>
            </div>

            <div className="vrf-report-box" style={{ marginBottom: '1rem' }}>
              <div><strong>Email:</strong> {inspectOfficer.user.email}</div>
              <div><strong>Phone:</strong> {inspectOfficer.user.phone || '—'}</div>
              <div><strong>Status:</strong> {inspectOfficer.user.status}</div>
              <div><strong>Invited On:</strong> {inspectOfficer.user.invitedDate || '—'}</div>
              <div><strong>Wallet Balance:</strong> ₹{inspectOfficer.st.walletBalance.toLocaleString('en-IN')}</div>
            </div>

            {inspectOfficer.st.cases.length === 0 ? (
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                No verification cases currently assigned to this officer.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', marginBottom: '1rem' }}>
                {inspectOfficer.st.cases.map((c) => (
                  <div key={c.id} style={{ padding: '0.6rem 0.85rem', borderRadius: '8px', backgroundColor: 'var(--bg-page)', border: '1px solid var(--color-border-light)', fontSize: '0.83rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong>{c.id} — {c.coupleNames}</strong>
                      <AdminStatusBadge status={c.effectiveStatus || c.status} />
                    </div>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                      Updated {c.lastUpdatedDate} • {c.decisionReason || 'Awaiting officer decision'}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
              <Button variant="outline" size="sm" onClick={() => setInspectOfficer(null)}>Close</Button>
              <Button to={`/admin/users/${inspectOfficer.user.id}`} variant="gold" size="sm">Open Full Profile</Button>
            </div>
          </div>
        </div>
      )}

      <AdminActionModal
        open={Boolean(modalAction)}
        title={`${modalAction?.next === 'Suspended' ? 'Suspend' : 'Reactivate'} Officer ${modalAction?.user?.fullName}?`}
        message="Updates verification officer portal access status and records an Audit Log entry."
        confirmLabel="Confirm Status Change"
        onConfirm={async (reason) => {
          try {
            await changeUserStatus(modalAction.user.id, modalAction.next, reason);
            setModalAction(null);
            setActionError('');
            setToast(`Officer ${modalAction.user.fullName} status updated.`);
            setTimeout(() => setToast(''), 4000);
          } catch (err) {
            setActionError(err?.message || 'Unable to update officer status.');
            setModalAction(null);
          }
        }}
        onCancel={() => setModalAction(null)}
      />
    </div>
  );
}
