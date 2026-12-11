import { useMemo, useState } from 'react';
import { Receipt, Search } from 'lucide-react';
import AdminStatusBadge from '../components/AdminStatusBadge';
import { useAdmin } from '../context/AdminContext';

export default function TransactionsPage() {
  const { unifiedTransactions } = useAdmin();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return unifiedTransactions
      .filter((t) => {
        if (typeFilter === 'All') return true;
        if (typeFilter === 'Commission') return t.type === 'Commission' || t.type === 'Credit';
        return t.type === typeFilter;
      })
      .filter((t) => {
        if (!q) return true;
        return (
          t.id.toLowerCase().includes(q) ||
          t.user.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q)
        );
      });
  }, [unifiedTransactions, search, typeFilter]);

  return (
    <div className="gdn-page">
      <section className="gdn-card">
        <div className="gdn-card__header">
          <div>
            <h2 className="gdn-card__title"><Receipt size={19} /> Unified Transactions ({filtered.length})</h2>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div style={{ position: 'relative' }}>
              <Search size={15} style={{ position: 'absolute', left: '0.7rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search ID, user, description..."
                style={{ padding: '0.48rem 0.7rem 0.48rem 2rem', borderRadius: '8px', border: '1px solid var(--color-border-light)', backgroundColor: 'var(--bg-input)', fontSize: '0.84rem' }}
              />
            </div>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              style={{ padding: '0.48rem 0.7rem', borderRadius: '8px', border: '1px solid var(--color-border-light)', backgroundColor: 'var(--bg-input)', fontSize: '0.84rem' }}
            >
              <option value="All">All Types</option>
              <option value="Revenue">Revenue</option>
              <option value="Commission">Commission</option>
              <option value="Withdrawal">Withdrawal</option>
            </select>
          </div>
        </div>

        <div className="gdn-table-wrap">
          <table className="gdn-table">
            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>User</th>
                <th>Type</th>
                <th>Description</th>
                <th>Amount (Demo)</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((t) => (
                <tr key={t.id}>
                  <td><strong>{t.id}</strong></td>
                  <td>{t.user}</td>
                  <td>{t.type}</td>
                  <td>{t.description}</td>
                  <td>
                    <strong>
                      {t.type === 'Withdrawal' ? '-' : '+'}₹{Math.abs(Number(t.amount || 0)).toLocaleString('en-IN')}
                    </strong>
                  </td>
                  <td>{t.date}</td>
                  <td><AdminStatusBadge status={t.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
