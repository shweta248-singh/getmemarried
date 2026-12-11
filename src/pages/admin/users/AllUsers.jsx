import { useMemo, useState } from 'react';
import { Users, Search, Eye, Edit3, Ban, RotateCcw, Trash2, X } from 'lucide-react';
import Button from '../../../components/ui/Button';
import EmptyState from '../../../components/guardian/EmptyState';
import AdminStatusBadge from '../components/AdminStatusBadge';
import AdminActionModal from '../components/AdminActionModal';
import { useAdmin } from '../context/AdminContext';

const FILTERS = [
  'All Users',
  'Daters',
  'Guardians',
  'Verification Team',
  'Active',
  'Suspended',
  'Pending Approval',
];

const PAGE_SIZE = 7;

export default function AllUsers() {
  const {
    unifiedUsers,
    globalSearchQuery,
    changeUserStatus,
    editUserDetails,
    deleteUserAccount,
  } = useAdmin();

  const [filter, setFilter] = useState('All Users');
  const [search, setSearch] = useState(globalSearchQuery || '');
  const [sortBy, setSortBy] = useState('date-desc');
  const [page, setPage] = useState(1);

  const [pendingAction, setPendingAction] = useState(null); // { type, user }
  const [editingUser, setEditingUser] = useState(null);
  const [editForm, setEditForm] = useState({ fullName: '', phone: '', location: '' });

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = unifiedUsers.filter((u) => {
      if (filter === 'Daters' && u.role !== 'Dater') return false;
      if (filter === 'Guardians' && u.role !== 'Guardian') return false;
      if (filter === 'Verification Team' && u.role !== 'Verification Team') return false;
      if (['Active', 'Suspended', 'Pending Approval'].includes(filter) && u.status !== filter) {
        return false;
      }
      if (!q) return true;
      return (
        u.id.toLowerCase().includes(q) ||
        u.fullName.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.role.toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'name-asc') return a.fullName.localeCompare(b.fullName);
      if (sortBy === 'name-desc') return b.fullName.localeCompare(a.fullName);
      if (sortBy === 'date-asc') return String(a.registrationDate).localeCompare(String(b.registrationDate));
      return String(b.registrationDate).localeCompare(String(a.registrationDate));
    });
  }, [unifiedUsers, filter, search, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const rows = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const openEditModal = (u) => {
    setEditingUser(u);
    setEditForm({
      fullName: u.fullName || '',
      phone: u.phone || '',
      location: u.location || '',
    });
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editingUser || !editForm.fullName.trim()) return;
    editUserDetails(
      editingUser.id,
      {
        fullName: editForm.fullName.trim(),
        phone: editForm.phone.trim(),
        location: editForm.location.trim(),
      },
      'Super Admin updated permitted contact/location fields.'
    );
    setEditingUser(null);
  };

  const handleConfirmAction = (reason) => {
    if (!pendingAction) return;
    const { type, user } = pendingAction;
    if (type === 'suspend') changeUserStatus(user.id, 'Suspended', reason);
    else if (type === 'reactivate') changeUserStatus(user.id, 'Active', reason);
    else if (type === 'delete') deleteUserAccount(user.id, reason);
    setPendingAction(null);
  };

  return (
    <div className="gdn-page">
      <section className="gdn-card">
        <div className="gdn-card__header">
          <div>
            <h2 className="gdn-card__title">
              <Users size={19} /> All Platform Users ({filtered.length})
            </h2>
            <p className="gdn-card__subtitle">
              Unified directory spanning Daters, Guardians, and Verification Team officers.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
            <div style={{ position: 'relative' }}>
              <Search
                size={15}
                style={{
                  position: 'absolute',
                  left: '0.7rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)',
                }}
              />
              <input
                type="search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search ID, name, email..."
                style={{
                  padding: '0.48rem 0.7rem 0.48rem 2rem',
                  borderRadius: '8px',
                  border: '1px solid var(--color-border-light)',
                  backgroundColor: 'var(--bg-input)',
                  color: 'var(--text-primary)',
                  fontSize: '0.84rem',
                }}
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort users"
              style={{
                padding: '0.48rem 0.7rem',
                borderRadius: '8px',
                border: '1px solid var(--color-border-light)',
                backgroundColor: 'var(--bg-input)',
                color: 'var(--text-primary)',
                fontSize: '0.84rem',
              }}
            >
              <option value="date-desc">Newest Registered</option>
              <option value="date-asc">Oldest Registered</option>
              <option value="name-asc">Name A → Z</option>
              <option value="name-desc">Name Z → A</option>
            </select>
          </div>
        </div>

        <div className="gdn-tabs" style={{ marginBottom: '1rem' }}>
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              className={`gdn-tab ${filter === f ? 'gdn-tab--active' : ''}`}
              onClick={() => {
                setFilter(f);
                setPage(1);
              }}
            >
              {f}
            </button>
          ))}
        </div>

        {rows.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No Users Match Filter"
            message="Adjust your role/status tab or search terms."
          />
        ) : (
          <>
            <div className="gdn-table-wrap">
              <table className="gdn-table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Contact</th>
                    <th>Role &amp; Joined</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((u) => (
                    <tr key={u.id}>
                      <td>
                        <div className="adm-user-cell">
                          <img
                            src={u.photo}
                            alt={u.fullName}
                            className="adm-user-cell__avatar"
                          />
                          <div className="adm-cell-stack">
                            <strong>{u.fullName}</strong>
                            <span className="adm-cell-sub">{u.id}</span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="adm-cell-stack">
                          <span>{u.email}</span>
                          <span className="adm-cell-sub" style={{ whiteSpace: 'nowrap' }}>{u.phone}</span>
                        </div>
                      </td>
                      <td>
                        <div className="adm-cell-stack">
                          <strong>{u.role}</strong>
                          <span className="adm-cell-sub" style={{ whiteSpace: 'nowrap' }}>{u.registrationDate}</span>
                        </div>
                      </td>
                      <td><AdminStatusBadge status={u.status} /></td>
                      <td>
                        <div className="adm-actions-row">
                          <Button to={`/admin/users/${u.id}`} variant="outline" size="sm" icon={Eye}>
                            View
                          </Button>
                          <Button variant="ghost" size="sm" icon={Edit3} onClick={() => openEditModal(u)}>
                            Edit
                          </Button>
                          {u.status === 'Suspended' || u.status === 'Pending Approval' ? (
                            <Button
                              variant="gold"
                              size="sm"
                              icon={RotateCcw}
                              onClick={() => setPendingAction({ type: 'reactivate', user: u })}
                            >
                              {u.status === 'Pending Approval' ? 'Approve' : 'Reactivate'}
                            </Button>
                          ) : (
                            <Button
                              variant="outline"
                              size="sm"
                              icon={Ban}
                              onClick={() => setPendingAction({ type: 'suspend', user: u })}
                            >
                              Suspend
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="sm"
                            icon={Trash2}
                            onClick={() => setPendingAction({ type: 'delete', user: u })}
                          >
                            Delete
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {totalPages > 1 && (
              <div className="vrf-pagination">
                <span>
                  Page {safePage} of {totalPages} ({filtered.length} users)
                </span>
                <div className="vrf-pagination__btns">
                  <button
                    type="button"
                    className="vrf-page-btn"
                    disabled={safePage <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    className="vrf-page-btn"
                    disabled={safePage >= totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </section>

      {/* Edit Permitted User Fields Modal */}
      {editingUser && (
        <div className="gdn-modal-backdrop" role="dialog" aria-modal="true" onClick={() => setEditingUser(null)}>
          <div className="gdn-modal gdn-modal--sm" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
              <h3 style={{ fontSize: '1.2rem' }}>Edit User Details ({editingUser.id})</h3>
              <button type="button" onClick={() => setEditingUser(null)} aria-label="Close">
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSaveEdit} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="gdn-field">
                <label htmlFor="adm-edit-name">Full Name *</label>
                <input
                  id="adm-edit-name"
                  value={editForm.fullName}
                  onChange={(e) => setEditForm((p) => ({ ...p, fullName: e.target.value }))}
                />
              </div>
              <div className="gdn-field">
                <label htmlFor="adm-edit-phone">Phone</label>
                <input
                  id="adm-edit-phone"
                  value={editForm.phone}
                  onChange={(e) => setEditForm((p) => ({ ...p, phone: e.target.value }))}
                />
              </div>
              <div className="gdn-field">
                <label htmlFor="adm-edit-loc">Location</label>
                <input
                  id="adm-edit-loc"
                  value={editForm.location}
                  onChange={(e) => setEditForm((p) => ({ ...p, location: e.target.value }))}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                <Button type="button" variant="outline" size="sm" onClick={() => setEditingUser(null)}>
                  Cancel
                </Button>
                <Button type="submit" variant="gold" size="sm">
                  Save &amp; Log Audit
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Confirmation + Audit Reason Modal */}
      <AdminActionModal
        open={Boolean(pendingAction)}
        title={
          pendingAction?.type === 'delete'
            ? `Confirm Delete: ${pendingAction?.user?.fullName}?`
            : pendingAction?.type === 'suspend'
              ? `Suspend ${pendingAction?.user?.fullName}?`
              : `Activate ${pendingAction?.user?.fullName}?`
        }
        message={
          pendingAction?.type === 'delete'
            ? 'Deleting an account removes it from active user directories and appends an immutable Audit Log entry.'
            : 'This governance change updates account access status across demo portals and creates an Audit Log entry.'
        }
        confirmLabel={
          pendingAction?.type === 'delete'
            ? 'Confirm Permanent Delete'
            : pendingAction?.type === 'suspend'
              ? 'Suspend Account'
              : 'Activate Account'
        }
        variant={pendingAction?.type === 'delete' ? 'primary' : 'gold'}
        onConfirm={handleConfirmAction}
        onCancel={() => setPendingAction(null)}
      />
    </div>
  );
}
