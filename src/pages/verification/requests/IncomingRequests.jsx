import { useMemo, useState } from 'react';
import { Inbox, Search } from 'lucide-react';
import Button from '../../../components/ui/Button';
import EmptyState from '../../../components/guardian/EmptyState';
import VerificationStatusBadge from '../components/VerificationStatusBadge';
import { useVerification } from '../context/VerificationContext';

const PAGE_SIZE = 5;

export default function IncomingRequests() {
  const { cases, globalSearchQuery } = useVerification();
  const [search, setSearch] = useState(globalSearchQuery || '');
  const [statusFilter, setStatusFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return cases
      .filter((c) => {
        if (statusFilter !== 'All' && c.status !== statusFilter) return false;
        if (dateFilter && c.submittedDate !== dateFilter) return false;
        if (!q) return true;
        return (
          c.id.toLowerCase().includes(q) ||
          c.coupleNames.toLowerCase().includes(q) ||
          (c.guardian?.name || '').toLowerCase().includes(q) ||
          (c.reportId || '').toLowerCase().includes(q)
        );
      })
      .sort((a, b) => String(b.submittedDate).localeCompare(String(a.submittedDate)));
  }, [cases, search, statusFilter, dateFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <div className="gdn-page">
      <section className="gdn-card">
        <div className="gdn-card__header">
          <div>
            <h2 className="gdn-card__title">
              <Inbox size={19} /> Incoming Verification Requests
            </h2>
            <p className="gdn-card__subtitle">
              Live queue populated automatically from Guardian progress reports submitted across panels.
            </p>
          </div>
          <span className="gdn-badge gdn-badge--gold">{filtered.length} Requests</span>
        </div>

        {/* Filters Row */}
        <div className="vrf-filter-row" style={{ marginBottom: '1rem' }}>
          <div className="gdn-field" style={{ flex: '1 1 240px', maxWidth: '340px' }}>
            <div style={{ position: 'relative' }}>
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
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search Case ID, couple, Guardian..."
                style={{ paddingLeft: '2.1rem', width: '100%' }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', alignItems: 'center' }}>
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by verification status"
              style={{
                padding: '0.55rem 0.8rem',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--color-border-light)',
                backgroundColor: 'var(--bg-input)',
                color: 'var(--text-primary)',
                fontSize: '0.85rem',
              }}
            >
              <option value="All">All Statuses</option>
              <option value="Pending Review">Pending Review</option>
              <option value="More Information Required">More Information Required</option>
              <option value="Flagged">Flagged</option>
              <option value="Approved">Approved</option>
              <option value="Declined">Declined</option>
            </select>

            <input
              type="date"
              value={dateFilter}
              onChange={(e) => {
                setDateFilter(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by report submission date"
              style={{
                padding: '0.5rem 0.75rem',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--color-border-light)',
                backgroundColor: 'var(--bg-input)',
                color: 'var(--text-primary)',
                fontSize: '0.85rem',
              }}
            />

            {(search || statusFilter !== 'All' || dateFilter) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearch('');
                  setStatusFilter('All');
                  setDateFilter('');
                  setPage(1);
                }}
              >
                Reset Filters
              </Button>
            )}
          </div>
        </div>

        {paginated.length === 0 ? (
          <EmptyState
            icon={Inbox}
            title="No Verification Requests Match"
            message="Try adjusting your search keywords, status filter, or report submission date."
            action={
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearch('');
                  setStatusFilter('All');
                  setDateFilter('');
                }}
              >
                Show All Requests
              </Button>
            }
          />
        ) : (
          <>
            <div className="gdn-table-wrap">
              <table className="gdn-table">
                <thead>
                  <tr>
                    <th>Case ID</th>
                    <th>Couple Names</th>
                    <th>Guardian Name</th>
                    <th>Engagement Date</th>
                    <th>Report Submitted</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {paginated.map((req) => (
                    <tr key={req.id}>
                      <td>
                        <strong>{req.id}</strong>
                        <span
                          style={{
                            display: 'block',
                            fontSize: '0.74rem',
                            color: 'var(--text-muted)',
                          }}
                        >
                          Report {req.reportId}
                        </span>
                      </td>
                      <td>
                        <strong>{req.coupleNames}</strong>
                      </td>
                      <td>{req.guardian?.name}</td>
                      <td>{req.engagementDate}</td>
                      <td>{req.submittedDate}</td>
                      <td>
                        <VerificationStatusBadge status={req.priority || 'Normal'} />
                      </td>
                      <td>
                        <VerificationStatusBadge status={req.status} />
                      </td>
                      <td>
                        <Button to={`/verification/cases/${req.id}`} variant="gold" size="sm">
                          View Case
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {totalPages > 1 && (
              <div className="vrf-pagination">
                <span>
                  Showing page {safePage} of {totalPages} ({filtered.length} total)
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
                  {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((p) => (
                    <button
                      key={p}
                      type="button"
                      className={`vrf-page-btn ${p === safePage ? 'vrf-page-btn--active' : ''}`}
                      onClick={() => setPage(p)}
                    >
                      {p}
                    </button>
                  ))}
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
    </div>
  );
}
