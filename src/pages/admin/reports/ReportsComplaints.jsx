import { useMemo, useState } from 'react';
import { Flag, Search, Eye } from 'lucide-react';
import Button from '../../../components/ui/Button';
import EmptyState from '../../../components/guardian/EmptyState';
import AdminStatusBadge from '../components/AdminStatusBadge';
import { REPORT_CATEGORIES } from '../../../data/adminMockData';
import { useAdmin } from '../context/AdminContext';

export default function ReportsComplaints() {
  const { complaints } = useAdmin();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return complaints
      .filter((c) => (categoryFilter === 'All' ? true : c.category === categoryFilter))
      .filter((c) => (statusFilter === 'All' ? true : c.status === statusFilter))
      .filter((c) => {
        if (!q) return true;
        return (
          c.id.toLowerCase().includes(q) ||
          c.reporter.toLowerCase().includes(q) ||
          c.reportedUser.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q)
        );
      });
  }, [complaints, search, categoryFilter, statusFilter]);

  return (
    <div className="gdn-page">
      <section className="gdn-card">
        <div className="gdn-card__header">
          <div>
            <h2 className="gdn-card__title">
              <Flag size={19} /> Reports &amp; Complaints ({filtered.length})
            </h2>
            <p className="gdn-card__subtitle">
              Platform safety queue unifying seeded complaints and live Dater safety reports.
            </p>
          </div>
        </div>

        <div className="vrf-filter-row" style={{ marginBottom: '1rem' }}>
          <div style={{ position: 'relative', flex: '1 1 220px', maxWidth: '300px' }}>
            <Search size={15} style={{ position: 'absolute', left: '0.7rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search report ID, reporter, user..."
              style={{ width: '100%', padding: '0.48rem 0.7rem 0.48rem 2rem', borderRadius: '8px', border: '1px solid var(--color-border-light)', backgroundColor: 'var(--bg-input)', fontSize: '0.84rem' }}
            />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              aria-label="Filter by category"
              style={{ padding: '0.48rem 0.7rem', borderRadius: '8px', border: '1px solid var(--color-border-light)', backgroundColor: 'var(--bg-input)', fontSize: '0.84rem' }}
            >
              <option value="All">All Categories</option>
              {REPORT_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by status"
              style={{ padding: '0.48rem 0.7rem', borderRadius: '8px', border: '1px solid var(--color-border-light)', backgroundColor: 'var(--bg-input)', fontSize: '0.84rem' }}
            >
              <option value="All">All Statuses</option>
              <option value="Open">Open</option>
              <option value="Under Investigation">Under Investigation</option>
              <option value="Escalated">Escalated</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={Flag}
            title="No Complaints Match"
            message="Adjust your category, status, or search filter."
          />
        ) : (
          <div className="gdn-table-wrap">
            <table className="gdn-table">
              <thead>
                <tr>
                  <th>Report</th>
                  <th>Parties</th>
                  <th>Category &amp; Details</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => (
                  <tr key={c.id}>
                    <td>
                      <div className="adm-cell-stack">
                        <strong>{c.id}</strong>
                        <span className="adm-cell-sub" style={{ whiteSpace: 'nowrap' }}>{c.submittedDate}</span>
                      </div>
                    </td>
                    <td>
                      <div className="adm-cell-stack">
                        <strong>{c.reportedUser}</strong>
                        <span className="adm-cell-sub">By {c.reporter}</span>
                      </div>
                    </td>
                    <td>
                      <div className="adm-cell-stack">
                        <strong>{c.category}</strong>
                        <span className="adm-cell-sub">{c.description}</span>
                      </div>
                    </td>
                    <td><AdminStatusBadge status={c.priority} /></td>
                    <td><AdminStatusBadge status={c.status} /></td>
                    <td>
                      <div className="adm-actions-row">
                        <Button to={`/admin/reports/${c.id}`} variant="gold" size="sm" icon={Eye}>
                          Review
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
