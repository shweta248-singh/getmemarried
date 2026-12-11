import { useState } from 'react';
import {
  UserCheck,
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

const INITIAL_GUARDIAN_FORM = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  city: 'Mumbai',
  state: 'Maharashtra',
  title: 'Certified Marriage & Family Guardian',
  experience: '8+ Years in Family & Marital Alignment Counselling',
  languages: 'English, Hindi',
  professionalBackground: '',
};

export default function GuardianManagement() {
  const {
    guardianData,
    changeUserStatus,
    provisionStaffAccount,
    resendStaffInvitation,
  } = useAdmin();

  const guardians = guardianData.guardians || [];

  const [inspectGuardian, setInspectGuardian] = useState(null);
  const [modalAction, setModalAction] = useState(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [form, setForm] = useState(INITIAL_GUARDIAN_FORM);
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [resendingId, setResendingId] = useState('');
  const [toast, setToast] = useState('');
  const [actionError, setActionError] = useState('');

  const handleOpenCreate = () => {
    setForm(INITIAL_GUARDIAN_FORM);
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
      const res = await provisionStaffAccount('GUARDIAN', {
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        city: form.city.trim(),
        state: form.state.trim(),
        title: form.title.trim(),
        experience: form.experience.trim(),
        languages: form.languages
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        professionalBackground: form.professionalBackground.trim(),
      });
      setCreateOpen(false);
      setActionError('');
      setToast(
        `Guardian invitation sent to ${form.email.trim()} (${res?.staff?.staffCode || 'Invited'}).`
      );
      setTimeout(() => setToast(''), 5000);
    } catch (err) {
      setFormError(err?.message || 'Unable to create Guardian invitation.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResendInvite = async (guardian) => {
    setResendingId(guardian.id);
    setActionError('');
    try {
      await resendStaffInvitation(guardian.id);
      setToast(`Invitation email re-sent to ${guardian.email}.`);
      setTimeout(() => setToast(''), 4500);
    } catch (err) {
      setActionError(err?.message || 'Unable to resend invitation right now.');
    } finally {
      setResendingId('');
    }
  };

  const getMetricsForGuardian = (guardian) => {
    const active = guardian.activeAssignmentsCount ?? 0;
    const completed = guardian.completedCasesCount ?? 0;
    const total = guardian.totalAssignmentsCount ?? active + completed;
    const pending = Math.max(0, active - completed);
    return {
      assignedCouples: active,
      completedAssignments: completed,
      totalAssignments: total,
      pendingReports: pending,
      completionRate: total > 0 ? `${Math.round((completed / total) * 100)}%` : 'N/A',
      walletBalance: guardian.availableBalance || 0,
      totalEarnings: guardian.totalEarnings || 0,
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
              <UserCheck size={19} /> Guardian Management ({guardians.length})
            </h2>
            <p className="gdn-card__subtitle">
              Invite certified Guardians via single-use email links, monitor caseloads, or manage account access.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <Button to="/admin/guardian-applications" variant="outline" size="sm">
              Guardian Applications
            </Button>
            <Button variant="gold" size="sm" icon={UserPlus} onClick={handleOpenCreate}>
              Create Guardian
            </Button>
          </div>
        </div>

        <div className="gdn-table-wrap">
          <table className="gdn-table">
            <thead>
              <tr>
                <th>Guardian</th>
                <th>Location &amp; Contact</th>
                <th>Languages &amp; Experience</th>
                <th>Workload</th>
                <th>Joined Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {guardians.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: '1.5rem', color: 'var(--text-muted)' }}>
                    No Guardian accounts found. Click &ldquo;Create Guardian&rdquo; to invite one.
                  </td>
                </tr>
              ) : (
                guardians.map((g) => {
                  const metrics = getMetricsForGuardian(g);
                  return (
                    <tr key={g.id}>
                      <td>
                        <div className="adm-cell-stack">
                          <strong>{g.fullName}</strong>
                          <span className="adm-cell-sub">
                            {g.staffCode || g.id} • {g.email}
                          </span>
                        </div>
                      </td>
                      <td>
                        <div className="adm-cell-stack">
                          <span>{g.location || 'India'}</span>
                          <span className="adm-cell-sub">{g.phone || '—'}</span>
                        </div>
                      </td>
                      <td>
                        <div className="adm-cell-stack">
                          <span>{(g.languages || ['English']).join(', ')}</span>
                          <span className="adm-cell-sub">{g.experience || 'Counselling Advisor'}</span>
                        </div>
                      </td>
                      <td>
                        <div className="adm-metrics-inline">
                          <span>Active: <strong>{metrics.assignedCouples}</strong></span>
                          <span>Done: <strong>{metrics.completedAssignments}</strong></span>
                        </div>
                      </td>
                      <td>
                        <div className="adm-cell-stack">
                          <span>{g.joinedDate || g.invitedDate || '—'}</span>
                          <span className="adm-cell-sub">₹{metrics.walletBalance.toLocaleString('en-IN')}</span>
                        </div>
                      </td>
                      <td>
                        <AdminStatusBadge status={g.status} />
                      </td>
                      <td>
                        <div className="adm-actions-row">
                          <Button
                            variant="outline"
                            size="sm"
                            icon={Eye}
                            onClick={() => setInspectGuardian({ user: g, metrics })}
                          >
                            Details
                          </Button>
                          {(g.status === 'Invited' || g.status === 'Pending Approval') && (
                            <Button
                              variant="gold"
                              size="sm"
                              icon={CheckCircle2}
                              onClick={() => setModalAction({ user: g, next: 'Active' })}
                            >
                              Approve
                            </Button>
                          )}
                          {g.status === 'Invited' && (
                            <Button
                              variant="outline"
                              size="sm"
                              icon={Mail}
                              loading={resendingId === g.id}
                              onClick={() => handleResendInvite(g)}
                            >
                              Resend Invite
                            </Button>
                          )}
                          {(g.status === 'Active' || g.status === 'Invited') && (
                            <Button
                              variant="outline"
                              size="sm"
                              icon={Ban}
                              onClick={() => setModalAction({ user: g, next: 'Suspended' })}
                            >
                              Suspend
                            </Button>
                          )}
                          {g.status === 'Suspended' && (
                            <Button
                              variant="gold"
                              size="sm"
                              icon={RotateCcw}
                              onClick={() => setModalAction({ user: g, next: 'Active' })}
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

      {/* Create Guardian Invitation Modal */}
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
                <h3 style={{ fontSize: '1.25rem' }}>Invite New Guardian Counsellor</h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                  Creates a GUARDIAN account in INVITED status and emails a single-use password setup link.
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
                <label htmlFor="grd-first">First Name *</label>
                <input
                  id="grd-first"
                  value={form.firstName}
                  onChange={(e) => setForm((p) => ({ ...p, firstName: e.target.value }))}
                  placeholder="e.g., Arvind"
                />
              </div>
              <div className="gdn-field">
                <label htmlFor="grd-last">Last Name *</label>
                <input
                  id="grd-last"
                  value={form.lastName}
                  onChange={(e) => setForm((p) => ({ ...p, lastName: e.target.value }))}
                  placeholder="e.g., Kulkarni"
                />
              </div>
              <div className="gdn-field">
                <label htmlFor="grd-email">Official Email *</label>
                <input
                  id="grd-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                  placeholder="guardian.name@example.com"
                />
              </div>
              <div className="gdn-field">
                <label htmlFor="grd-phone">Phone Number *</label>
                <input
                  id="grd-phone"
                  value={form.phone}
                  onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                  placeholder="+91 98200 12345"
                />
              </div>
              <div className="gdn-field">
                <label htmlFor="grd-city">City</label>
                <input
                  id="grd-city"
                  value={form.city}
                  onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
                />
              </div>
              <div className="gdn-field">
                <label htmlFor="grd-state">State</label>
                <input
                  id="grd-state"
                  value={form.state}
                  onChange={(e) => setForm((p) => ({ ...p, state: e.target.value }))}
                />
              </div>
              <div className="gdn-field">
                <label htmlFor="grd-title">Title</label>
                <input
                  id="grd-title"
                  value={form.title}
                  onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                />
              </div>
              <div className="gdn-field">
                <label htmlFor="grd-langs">Languages (comma-separated)</label>
                <input
                  id="grd-langs"
                  value={form.languages}
                  onChange={(e) => setForm((p) => ({ ...p, languages: e.target.value }))}
                />
              </div>
              <div className="gdn-field" style={{ gridColumn: '1 / -1' }}>
                <label htmlFor="grd-exp">Experience</label>
                <input
                  id="grd-exp"
                  value={form.experience}
                  onChange={(e) => setForm((p) => ({ ...p, experience: e.target.value }))}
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

      {/* Guardian Inspector Modal */}
      {inspectGuardian && (
        <div className="gdn-modal-backdrop" role="dialog" aria-modal="true" onClick={() => setInspectGuardian(null)}>
          <div className="gdn-modal" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
              <div>
                <span className="gdn-badge gdn-badge--gold">{inspectGuardian.user.staffCode || inspectGuardian.user.id}</span>
                <h3 style={{ fontSize: '1.3rem', marginTop: '0.2rem' }}>{inspectGuardian.user.fullName}</h3>
              </div>
              <button type="button" onClick={() => setInspectGuardian(null)} aria-label="Close">
                <X size={18} />
              </button>
            </div>

            <div className="vrf-report-box" style={{ marginBottom: '1rem' }}>
              <div><strong>Email:</strong> {inspectGuardian.user.email}</div>
              <div><strong>Phone:</strong> {inspectGuardian.user.phone || '—'}</div>
              <div><strong>Location:</strong> {inspectGuardian.user.location || 'India'}</div>
              <div><strong>Languages:</strong> {(inspectGuardian.user.languages || ['English']).join(', ')}</div>
              <div><strong>Experience:</strong> {inspectGuardian.user.experience || '—'}</div>
              <div><strong>Status:</strong> {inspectGuardian.user.status}</div>
              <div><strong>Joined On:</strong> {inspectGuardian.user.joinedDate || inspectGuardian.user.invitedDate || '—'}</div>
              <div><strong>Active Couples:</strong> {inspectGuardian.metrics.assignedCouples}</div>
              <div><strong>Completed Cases:</strong> {inspectGuardian.metrics.completedAssignments}</div>
              <div><strong>Completion Rate:</strong> {inspectGuardian.metrics.completionRate}</div>
              <div><strong>Acceptance Rate:</strong> 94% • <strong>Reputation:</strong> 4.8 / 5</div>
              <div><strong>Wallet Balance:</strong> ₹{inspectGuardian.metrics.walletBalance.toLocaleString('en-IN')}</div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
              <Button variant="outline" size="sm" onClick={() => setInspectGuardian(null)}>Close</Button>
              <Button to={`/admin/users/${inspectGuardian.user.id}`} variant="gold" size="sm">Open Full Profile</Button>
            </div>
          </div>
        </div>
      )}

      <AdminActionModal
        open={Boolean(modalAction)}
        title={`${modalAction?.next === 'Suspended' ? 'Suspend' : 'Reactivate'} Guardian ${modalAction?.user?.fullName}?`}
        message="This updates the Guardian account status and records an immutable Audit Log entry."
        confirmLabel="Confirm Status Change"
        onConfirm={async (reason) => {
          try {
            await changeUserStatus(modalAction.user.id, modalAction.next, reason);
            setModalAction(null);
            setActionError('');
            setToast(`Guardian ${modalAction.user.fullName} status updated.`);
            setTimeout(() => setToast(''), 4000);
          } catch (err) {
            setActionError(err?.message || 'Unable to update Guardian status.');
            setModalAction(null);
          }
        }}
        onCancel={() => setModalAction(null)}
      />
    </div>
  );
}
