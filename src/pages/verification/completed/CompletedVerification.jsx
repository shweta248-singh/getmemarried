import { useMemo, useState } from 'react';
import { CheckCircle2, Search } from 'lucide-react';
import Button from '../../../components/ui/Button';
import EmptyState from '../../../components/guardian/EmptyState';
import VerificationStatusBadge from '../components/VerificationStatusBadge';
import { useVerification } from '../context/VerificationContext';

export default function CompletedVerification() {
  const { cases } = useVerification();
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  const completed = useMemo(() => {
    const q = search.trim().toLowerCase();
    return cases
      .filter((c) => c.status === 'Approved' || c.status === 'Declined')
      .filter((c) => filter === 'All' || c.status === filter)
      .filter((c) => {
        if (!q) return true;
        return (
          c.id.toLowerCase().includes(q) ||
          c.coupleNames.toLowerCase().includes(q) ||
          (c.guardian?.name || '').toLowerCase().includes(q) ||
          (c.decisionReason || '').toLowerCase().includes(q)
        );
      })
      .sort((a, b) => String(b.decisionDate || '').localeCompare(String(a.decisionDate || '')));
  }, [cases, filter, search]);

  return (
    <div className="gdn-page">
      <section className="gdn-card">
        <div className="gdn-card__header">
          <div>
            <h2 className="gdn-card__title">
              <CheckCircle2 size={19} /> Completed Verification ({completed.length})
            </h2>
            <p className="gdn-card__subtitle">
              Archive of finalized Approved and Declined verification cases with officer decision logs.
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
              placeholder="Search completed cases..."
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
          {['All', 'Approved', 'Declined'].map((f) => (
            <button
              key={f}
              type="button"
              className={`gdn-tab ${filter === f ? 'gdn-tab--active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f === 'All' ? 'All Completed' : `${f} Cases`}
            </button>
          ))}
        </div>

        {completed.length === 0 ? (
          <EmptyState
            icon={CheckCircle2}
            title="No Completed Verifications Match"
            message="Approved and Declined verification cases appear here once finalized by an officer."
          />
        ) : (
          <div className="gdn-table-wrap">
            <table className="gdn-table">
              <thead>
                <tr>
                  <th>Case ID</th>
                  <th>Couple</th>
                  <th>Guardian</th>
                  <th>Verification Officer</th>
                  <th>Decision Date</th>
                  <th>Status</th>
                  <th>Decision Reason</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                {completed.map((c) => (
                  <tr key={c.id}>
                    <td>
                      <strong>{c.id}</strong>
                    </td>
                    <td>{c.coupleNames}</td>
                    <td>{c.guardian?.name}</td>
                    <td>
                      {c.assignedOfficer?.name} ({c.assignedOfficer?.id})
                    </td>
                    <td>{c.decisionDate || c.lastUpdatedDate}</td>
                    <td>
                      <VerificationStatusBadge status={c.status} />
                    </td>
                    <td style={{ maxWidth: '280px' }}>{c.decisionReason || '—'}</td>
                    <td>
                      <Button to={`/verification/cases/${c.id}`} variant="outline" size="sm">
                        View Case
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
