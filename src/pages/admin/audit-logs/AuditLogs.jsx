import { useMemo, useState } from 'react';
import { ScrollText, Search } from 'lucide-react';
import AdminStatusBadge from '../components/AdminStatusBadge';
import { useAdmin } from '../context/AdminContext';

export default function AuditLogs() {
  const { auditLogs } = useAdmin();
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return auditLogs.filter((l) => {
      if (!q) return true;
      return (
        l.id.toLowerCase().includes(q) ||
        l.action.toLowerCase().includes(q) ||
        l.target.toLowerCase().includes(q) ||
        l.reason.toLowerCase().includes(q) ||
        l.referenceId.toLowerCase().includes(q)
      );
    });
  }, [auditLogs, search]);

  return (
    <div className="gdn-page">
      <section className="gdn-card">
        <div className="gdn-card__header">
          <div>
            <h2 className="gdn-card__title">
              <ScrollText size={19} /> Administrative Audit Logs ({filtered.length})
            </h2>
            <p className="gdn-card__subtitle">
              Chronological accountability trail across user actions, safety resolutions, rules, and payouts.
            </p>
          </div>
          <div style={{ position: 'relative', flex: '1 1 220px', maxWidth: '100%', minWidth: 0 }}>
            <Search size={15} style={{ position: 'absolute', left: '0.7rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search AUD ID, action, target, ref..."
              style={{ width: '100%', padding: '0.48rem 0.7rem 0.48rem 2rem', borderRadius: '8px', border: '1px solid var(--color-border-light)', backgroundColor: 'var(--bg-input)', fontSize: '0.84rem' }}
            />
          </div>
        </div>

        <div className="gdn-table-wrap">
          <table className="gdn-table">
            <thead>
              <tr>
                <th>Audit &amp; Ref</th>
                <th>Action &amp; Admin</th>
                <th>Target Record</th>
                <th>Status Transition</th>
                <th>Reason</th>
                <th>Date &amp; Time</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((log) => (
                <tr key={log.id}>
                  <td>
                    <div className="adm-cell-stack">
                      <span className="adm-audit-badge">{log.id}</span>
                      <span className="adm-cell-sub">{log.referenceId}</span>
                    </div>
                  </td>
                  <td>
                    <div className="adm-cell-stack">
                      <strong>{log.action}</strong>
                      <span className="adm-cell-sub">{log.adminId}</span>
                    </div>
                  </td>
                  <td>{log.target}</td>
                  <td>
                    <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                      {log.previousStatus || '—'} →
                    </span>{' '}
                    <AdminStatusBadge status={log.newStatus} />
                  </td>
                  <td>{log.reason}</td>
                  <td style={{ whiteSpace: 'nowrap' }}>
                    {log.date}
                    <span className="adm-cell-sub" style={{ display: 'block' }}>
                      {log.time}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
