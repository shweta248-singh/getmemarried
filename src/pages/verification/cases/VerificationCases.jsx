import { useMemo, useState } from 'react';
import { FolderCheck, Search } from 'lucide-react';
import Button from '../../../components/ui/Button';
import EmptyState from '../../../components/guardian/EmptyState';
import VerificationStatusBadge from '../components/VerificationStatusBadge';
import { useVerification } from '../context/VerificationContext';

const STATUS_TABS = [
  'All',
  'Pending Review',
  'More Information Required',
  'Flagged',
  'Approved',
  'Declined',
];

export default function VerificationCases() {
  const { cases, globalSearchQuery } = useVerification();
  const [tab, setTab] = useState('All');
  const [search, setSearch] = useState(globalSearchQuery || '');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return cases
      .filter((c) => {
        if (tab !== 'All' && c.status !== tab) return false;
        if (!q) return true;
        return (
          c.id.toLowerCase().includes(q) ||
          c.coupleNames.toLowerCase().includes(q) ||
          (c.guardian?.name || '').toLowerCase().includes(q) ||
          (c.reportId || '').toLowerCase().includes(q)
        );
      })
      .sort((a, b) => String(b.lastUpdatedDate).localeCompare(String(a.lastUpdatedDate)));
  }, [cases, tab, search]);

  return (
    <div className="gdn-page">
      <section className="gdn-card">
        <div className="gdn-card__header">
          <div>
            <h2 className="gdn-card__title">
              <FolderCheck size={19} /> Verification Cases ({cases.length})
            </h2>
            <p className="gdn-card__subtitle">
              Sequential unique Case IDs (GMM-VRF-000001 format) linked directly to Guardian reports.
            </p>
          </div>
          <div style={{ position: 'relative', flex: '1 1 220px', maxWidth: '100%', minWidth: 0 }}>
            <Search
              size={15}
              style={{
                position: 'absolute',
                left: '0.75rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)',
              }}
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Case ID, couple..."
              style={{
                width: '100%',
                padding: '0.52rem 0.75rem 0.52rem 2.1rem',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--color-border-light)',
                backgroundColor: 'var(--bg-input)',
                color: 'var(--text-primary)',
                fontSize: '0.86rem',
              }}
            />
          </div>
        </div>

        <div className="gdn-tabs" style={{ marginBottom: '1rem' }}>
          {STATUS_TABS.map((t) => (
            <button
              key={t}
              type="button"
              className={`gdn-tab ${tab === t ? 'gdn-tab--active' : ''}`}
              onClick={() => setTab(t)}
            >
              {t}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={FolderCheck}
            title="No Verification Cases Found"
            message="Adjust your selected status tab or search filter to locate a case."
          />
        ) : (
          <div className="gdn-table-wrap">
            <table className="gdn-table">
              <thead>
                <tr>
                  <th>Case ID</th>
                  <th>Couple</th>
                  <th>Assigned Officer</th>
                  <th>Guardian &amp; Report</th>
                  <th>Last Updated</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => (
                  <tr key={c.id}>
                    <td>
                      <strong>{c.id}</strong>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        <img
                          src={c.partnerA?.photo}
                          alt={c.partnerA?.name}
                          style={{
                            width: 34,
                            height: 34,
                            borderRadius: '50%',
                            objectFit: 'cover',
                          }}
                        />
                        <div>
                          <strong style={{ display: 'block' }}>{c.coupleNames}</strong>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                            {c.location}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td>
                      {c.assignedOfficer?.name} ({c.assignedOfficer?.id})
                    </td>
                    <td>
                      {c.guardian?.name}
                      <span
                        style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)' }}
                      >
                        {c.reportId} • Submitted {c.submittedDate}
                      </span>
                    </td>
                    <td>{c.lastUpdatedDate}</td>
                    <td>
                      <VerificationStatusBadge status={c.status} />
                    </td>
                    <td>
                      <Button to={`/verification/cases/${c.id}`} variant="primary" size="sm">
                        Open Case
                      </Button>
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
