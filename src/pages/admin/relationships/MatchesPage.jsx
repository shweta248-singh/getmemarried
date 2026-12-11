import { useState } from 'react';
import { Link2, Search } from 'lucide-react';
import AdminStatusBadge from '../components/AdminStatusBadge';
import { useAdmin } from '../context/AdminContext';

export default function MatchesPage() {
  const { platformMatches } = useAdmin();
  const [search, setSearch] = useState('');

  const filtered = platformMatches.filter((m) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      m.id.toLowerCase().includes(q) ||
      m.daterA.toLowerCase().includes(q) ||
      m.daterB.toLowerCase().includes(q)
    );
  });

  return (
    <div className="gdn-page">
      <section className="gdn-card">
        <div className="gdn-card__header">
          <div>
            <h2 className="gdn-card__title"><Link2 size={19} /> Mutual Matches ({filtered.length})</h2>
            <p className="gdn-card__subtitle">Platform-wide mutual matches synchronized from Dater &amp; Shared Workflow state.</p>
          </div>
          <div style={{ position: 'relative' }}>
            <Search size={15} style={{ position: 'absolute', left: '0.7rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search match ID or Dater..."
              style={{ padding: '0.48rem 0.7rem 0.48rem 2rem', borderRadius: '8px', border: '1px solid var(--color-border-light)', backgroundColor: 'var(--bg-input)', fontSize: '0.84rem' }}
            />
          </div>
        </div>

        <div className="gdn-table-wrap">
          <table className="gdn-table">
            <thead>
              <tr>
                <th>Match ID</th>
                <th>Dater A</th>
                <th>Dater B</th>
                <th>Match Date</th>
                <th>Match Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((m) => (
                <tr key={m.id}>
                  <td><strong>{m.id}</strong></td>
                  <td>{m.daterA}</td>
                  <td>{m.daterB}</td>
                  <td>{m.matchDate}</td>
                  <td><AdminStatusBadge status={m.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
