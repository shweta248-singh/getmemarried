import { TrendingUp, IndianRupee, Wallet, Banknote, Clock } from 'lucide-react';
import Button from '../../../components/ui/Button';
import GuardianStatCard from '../../../components/guardian/GuardianStatCard';
import AdminStatusBadge from '../components/AdminStatusBadge';
import AdminAnalyticsChart from '../components/AdminAnalyticsChart';
import { useAdmin } from '../context/AdminContext';

export default function FinanceOverview() {
  const { kpis, revenueEntries, unifiedWithdrawals } = useAdmin();

  const cards = [
    { label: 'Total Revenue (Demo)', value: `₹${kpis.totalRevenue.toLocaleString('en-IN')}`, icon: TrendingUp },
    { label: 'Revenue This Month', value: `₹${kpis.revenueThisMonth.toLocaleString('en-IN')}`, icon: IndianRupee },
    { label: 'Total Commission', value: `₹${kpis.totalCommission.toLocaleString('en-IN')}`, icon: Wallet },
    { label: 'Pending Commission', value: `₹${kpis.pendingCommission.toLocaleString('en-IN')}`, icon: Clock },
    { label: 'Total Withdrawals', value: `₹${kpis.totalWithdrawals.toLocaleString('en-IN')}`, icon: Banknote },
    { label: 'Outstanding Withdrawal Requests', value: kpis.pendingWithdrawalsCount, icon: Banknote },
  ];

  return (
    <div className="gdn-page">
      <section className="gdn-stats-grid" aria-label="Revenue Summary Cards">
        {cards.map((c) => (
          <GuardianStatCard key={c.label} icon={c.icon} label={c.label} value={c.value} />
        ))}
      </section>

      <section className="gdn-split-grid">
        <div className="gdn-card">
          <div className="gdn-card__header">
            <h2 className="gdn-card__title"><TrendingUp size={19} /> Demo Revenue Entries</h2>
            <Button to="/admin/commissions" variant="outline" size="sm">Manage Commission Rules</Button>
          </div>
          <div className="gdn-table-wrap">
            <table className="gdn-table">
              <thead>
                <tr>
                  <th>Reference</th>
                  <th>Member</th>
                  <th>Description</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {revenueEntries.map((r) => (
                  <tr key={r.id}>
                    <td><strong>{r.id}</strong></td>
                    <td>{r.user}</td>
                    <td>{r.description}</td>
                    <td>{r.date}</td>
                    <td><strong>₹{Number(r.amount).toLocaleString('en-IN')}</strong></td>
                    <td><AdminStatusBadge status={r.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="gdn-card">
          <div className="gdn-card__header">
            <h3 className="gdn-card__title">Financial Distribution (Demo)</h3>
            <Button to="/admin/withdrawals" variant="gold" size="sm">Review Withdrawals</Button>
          </div>
          <AdminAnalyticsChart
            data={[
              { label: 'Revenue', value: kpis.totalRevenue, displayValue: `₹${Math.round(kpis.totalRevenue / 1000)}k`, color: '#172c29' },
              { label: 'Commission', value: kpis.totalCommission, displayValue: `₹${Math.round(kpis.totalCommission / 1000)}k`, color: '#b88955' },
              { label: 'Pending Cmm', value: kpis.pendingCommission, displayValue: `₹${Math.round(kpis.pendingCommission / 1000)}k`, color: '#9a6e3d' },
              { label: 'Withdrawals', value: kpis.totalWithdrawals, displayValue: `₹${Math.round(kpis.totalWithdrawals / 1000)}k`, color: '#1f5c47' },
            ]}
          />
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.75rem' }}>
            Pending Withdrawal Queue: <strong>{kpis.pendingWithdrawalsCount}</strong> requests totaling{' '}
            <strong>
              ₹
              {unifiedWithdrawals
                .filter((w) => w.status === 'Pending' || w.status === 'Pending Admin Review')
                .reduce((s, w) => s + Number(w.amount || 0), 0)
                .toLocaleString('en-IN')}
            </strong>
          </p>
        </div>
      </section>
    </div>
  );
}
