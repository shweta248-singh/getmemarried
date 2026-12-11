import { useMemo, useState } from 'react';
import {
  Wallet,
  IndianRupee,
  Clock,
  Banknote,
  Info,
  TrendingUp,
} from 'lucide-react';
import Button from '../../../components/ui/Button';
import GuardianStatCard from '../../../components/guardian/GuardianStatCard';
import VerificationStatusBadge from '../components/VerificationStatusBadge';
import { useVerification } from '../context/VerificationContext';

export default function VerificationWallet() {
  const {
    walletSummary,
    transactions,
    withdrawals,
    commissionRule,
  } = useVerification();

  const [tab, setTab] = useState('All');

  const filteredTransactions = useMemo(() => {
    if (tab === 'Commission') return transactions.filter((t) => t.type === 'Commission');
    if (tab === 'Withdrawals') return transactions.filter((t) => t.type === 'Withdrawal');
    return transactions;
  }, [transactions, tab]);

  const cards = [
    {
      label: 'Total Earnings',
      value: `₹${Number(walletSummary.totalEarnings || 0).toLocaleString('en-IN')}`,
      icon: TrendingUp,
    },
    {
      label: 'Total Commission',
      value: `₹${Number(walletSummary.totalCommission ?? walletSummary.totalEarnings ?? 0).toLocaleString('en-IN')}`,
      icon: IndianRupee,
      hint: `₹${Number(walletSummary.perCaseRate || 2500).toLocaleString('en-IN')} per approved case`,
    },
    {
      label: 'Available Balance',
      value: `₹${Number(walletSummary.availableBalance || 0).toLocaleString('en-IN')}`,
      icon: Wallet,
      hint: 'Ready to withdraw',
    },
    {
      label: 'Pending Earnings',
      value: `₹${Number(walletSummary.pendingEarnings || 0).toLocaleString('en-IN')}`,
      icon: Clock,
      hint: 'From pending cases (est.)',
    },
    {
      label: 'Total Withdrawals',
      value: `₹${Number(walletSummary.totalWithdrawals ?? walletSummary.withdrawnToDate ?? 0).toLocaleString('en-IN')}`,
      icon: Banknote,
    },
  ];

  return (
    <div className="gdn-page">
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.55rem',
          padding: '0.75rem 1rem',
          borderRadius: '10px',
          backgroundColor: 'var(--color-gold-tint)',
          border: '1px solid var(--color-border-gold)',
          fontSize: '0.83rem',
          color: 'var(--text-heading)',
        }}
      >
        <Info size={16} style={{ color: 'var(--color-champagne-gold)', flexShrink: 0 }} />
        <span>
          <strong>Commission Rule:</strong>{' '}
          {String(
            commissionRule.description ||
              'Credits Verification Officer once per unique case upon Approved decision.'
          )
            .replace(/^configurable demonstration rule:\s*/i, '')
            .replace(/^[a-z]/, (ch) => ch.toUpperCase())}{' '}
          Current rate:{' '}
          <strong>
            {commissionRule.currencySymbol || '₹'}
            {Number(commissionRule.perApprovedVerificationAmount ?? commissionRule.amount ?? 2500).toLocaleString('en-IN')}
            /case
          </strong>
          . Duplicate credits per case are prevented automatically.
        </span>
      </div>

      <section className="gdn-stats-grid" aria-label="Wallet Summary">
        {cards.map((c) => (
          <GuardianStatCard
            key={c.label}
            icon={c.icon}
            label={c.label}
            value={c.value}
            hint={c.hint}
          />
        ))}
      </section>

      <section className="gdn-card">
        <div className="gdn-card__header">
          <div>
            <h2 className="gdn-card__title">
              <Wallet size={19} /> Earnings &amp; Commission Ledger
            </h2>
          </div>
          <Button to="/verification/withdrawals" variant="gold" icon={Banknote} iconPosition="left">
            Request Withdrawal
          </Button>
        </div>

        <div className="gdn-tabs" style={{ marginBottom: '1rem' }}>
          {[
            { id: 'All', label: `All Transactions (${transactions.length})` },
            { id: 'Commission', label: 'Commission Transactions' },
            { id: 'Withdrawals', label: `Withdrawal History (${withdrawals.length})` },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              className={`gdn-tab ${tab === item.id ? 'gdn-tab--active' : ''}`}
              onClick={() => setTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="gdn-table-wrap">
          <table className="gdn-table">
            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>Case ID</th>
                <th>Type</th>
                <th>Description</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
                    No ledger entries match this filter.
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((txn) => (
                  <tr key={txn.id}>
                    <td>
                      <strong>{txn.id}</strong>
                    </td>
                    <td>{txn.caseId}</td>
                    <td>
                      <span
                        className={`gdn-badge ${
                          txn.type === 'Commission' ? 'gdn-badge--success' : 'gdn-badge--gold'
                        }`}
                      >
                        {txn.type}
                      </span>
                    </td>
                    <td>{txn.description}</td>
                    <td>{txn.date}</td>
                    <td>
                      <strong>
                        {txn.type === 'Commission' || txn.type === 'Credit' ? '+' : '-'}₹
                        {Math.abs(Number(txn.amount || 0)).toLocaleString('en-IN')}
                      </strong>
                    </td>
                    <td>
                      <VerificationStatusBadge status={txn.status} />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
