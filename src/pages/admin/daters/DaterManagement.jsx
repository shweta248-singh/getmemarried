import { useMemo, useState } from 'react';
import { Heart, Search, Eye, Ban, RotateCcw, Image as ImageIcon } from 'lucide-react';
import Button from '../../../components/ui/Button';
import AdminStatusBadge from '../components/AdminStatusBadge';
import AdminActionModal from '../components/AdminActionModal';
import { useAdmin } from '../context/AdminContext';

export default function DaterManagement() {
  const {
    unifiedUsers,
    platformMatches,
    platformEngagements,
    complaints,
    changeUserStatus,
  } = useAdmin();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedDater, setSelectedDater] = useState(null);
  const [modalAction, setModalAction] = useState(null);

  const daters = useMemo(() => {
    const q = search.trim().toLowerCase();
    return unifiedUsers
      .filter((u) => u.role === 'Dater')
      .filter((u) => statusFilter === 'All' || u.status === statusFilter)
      .filter((u) => {
        if (!q) return true;
        return (
          u.fullName.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q) ||
          (u.location || '').toLowerCase().includes(q)
        );
      });
  }, [unifiedUsers, search, statusFilter]);

  return (
    <div className="gdn-page">
      <section className="gdn-card">
        <div className="gdn-card__header">
          <div>
            <h2 className="gdn-card__title">
              <Heart size={19} /> Dater Accounts ({daters.length})
            </h2>
            <p className="gdn-card__subtitle">
              Inspect profile completion, uploaded photos, matches, engagements, and safety reports.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
            <div style={{ position: 'relative' }}>
              <Search size={15} style={{ position: 'absolute', left: '0.7rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search Dater, city..."
                style={{ padding: '0.48rem 0.7rem 0.48rem 2rem', borderRadius: '8px', border: '1px solid var(--color-border-light)', backgroundColor: 'var(--bg-input)', fontSize: '0.84rem' }}
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              style={{ padding: '0.48rem 0.7rem', borderRadius: '8px', border: '1px solid var(--color-border-light)', backgroundColor: 'var(--bg-input)', fontSize: '0.84rem' }}
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Suspended">Suspended</option>
            </select>
          </div>
        </div>

        <div className="gdn-table-wrap">
          <table className="gdn-table">
            <thead>
              <tr>
                <th>Dater</th>
                <th>Location &amp; Religion</th>
                <th>Completion</th>
                <th>Matches</th>
                <th>Complaints</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {daters.map((d) => {
                const mCount = platformMatches.filter(
                  (m) => m.daterAId === d.id || m.daterBId === d.id || m.daterA === d.fullName || m.daterB === d.fullName
                ).length;
                const cCount = complaints.filter(
                  (c) => c.reportedUserId === d.id || c.reportedUser === d.fullName
                ).length;

                return (
                  <tr key={d.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        <img src={d.photo} alt={d.fullName} style={{ width: 36, height: 36, borderRadius: '50%', objectFit: 'cover' }} />
                        <div>
                          <strong style={{ display: 'block' }}>{d.fullName}</strong>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{d.id} • {d.email}</span>
                        </div>
                      </div>
                    </td>
                    <td>{d.location || '—'} • {d.religion || '—'}</td>
                    <td><strong>{d.profileCompletion ?? 75}%</strong></td>
                    <td>{mCount}</td>
                    <td>{cCount}</td>
                    <td><AdminStatusBadge status={d.status} /></td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                        <Button to={`/admin/users/${d.id}`} variant="outline" size="sm" icon={Eye}>
                          Profile
                        </Button>
                        <Button variant="ghost" size="sm" icon={ImageIcon} onClick={() => setSelectedDater(d)}>
                          Photos
                        </Button>
                        {d.status !== 'Suspended' ? (
                          <Button variant="outline" size="sm" icon={Ban} onClick={() => setModalAction({ dater: d, next: 'Suspended' })}>
                            Suspend
                          </Button>
                        ) : (
                          <Button variant="gold" size="sm" icon={RotateCcw} onClick={() => setModalAction({ dater: d, next: 'Active' })}>
                            Reactivate
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Photos & Quick Engagement Modal */}
      {selectedDater && (
        <div className="gdn-modal-backdrop" role="dialog" aria-modal="true" onClick={() => setSelectedDater(null)}>
          <div className="gdn-modal" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{selectedDater.fullName} — Photos &amp; Engagements</h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '0.9rem' }}>
              Profile Completion: {selectedDater.profileCompletion ?? 75}% • {selectedDater.marriageIntention || 'Marriage-focused'}
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
              {(selectedDater.photos || [{ id: 'primary', url: selectedDater.photo }]).map((p) => (
                <img
                  key={p.id}
                  src={p.url}
                  alt={selectedDater.fullName}
                  style={{ width: 110, height: 110, borderRadius: '10px', objectFit: 'cover', border: p.isPrimary ? '2px solid var(--color-champagne-gold)' : '1px solid var(--color-border-light)' }}
                />
              ))}
            </div>
            <p style={{ fontSize: '0.84rem', marginBottom: '1rem' }}>
              <strong>Linked Engagements:</strong>{' '}
              {platformEngagements.filter((e) => e.coupleNames?.includes(selectedDater.fullName)).length}
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
              <Button variant="outline" size="sm" onClick={() => setSelectedDater(null)}>Close</Button>
              <Button to={`/admin/users/${selectedDater.id}`} variant="gold" size="sm">Open Full Dater Record</Button>
            </div>
          </div>
        </div>
      )}

      <AdminActionModal
        open={Boolean(modalAction)}
        title={modalAction?.next === 'Suspended' ? `Suspend Dater ${modalAction?.dater?.fullName}?` : `Reactivate ${modalAction?.dater?.fullName}?`}
        message="This updates the Dater account status across platform workflows and appends an audit log."
        confirmLabel={modalAction?.next === 'Suspended' ? 'Confirm Suspend' : 'Confirm Reactivate'}
        onConfirm={(reason) => {
          changeUserStatus(modalAction.dater.id, modalAction.next, reason);
          setModalAction(null);
        }}
        onCancel={() => setModalAction(null)}
      />
    </div>
  );
}
