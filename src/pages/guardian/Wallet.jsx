import { useMemo, useState } from 'react';
import { Wallet as WalletIcon, IndianRupee, Clock, Banknote, ArrowRight } from 'lucide-react';
import Button from '../../components/ui/Button';
import GuardianStatCard from '../../components/guardian/GuardianStatCard';
import EarningsChart from '../../components/guardian/EarningsChart';
import WalletTransactionTable from '../../components/guardian/WalletTransactionTable';
import { useGuardian } from '../../context/GuardianContext';

export default function Wallet() {
  const { walletSummary, monthlyEarnings, transactions } = useGuardian();
  const [filterType, setFilterType] = useState('All');

  const filteredTxns = useMemo(() => {
    if (filterType === 'All') return transactions;
    if (filterType === 'Pending') return transactions.filter((t) => t.status === 'Pending');
    if (filterType === 'Credit') {
      return transactions.filter((t) => t.type === 'Credit' || t.type === 'Commission');
    }
    return transactions.filter((t) => t.type === filterType);
  }, [transactions, filterType]);

  return (
    <div className="gdn-page">
      {/* Wallet Statistics */}
      <section className="gdn-stats-grid">
        <GuardianStatCard
          icon={IndianRupee}
          label="Total Earnings (Demo)"
          value={`₹${walletSummary.totalEarnings.toLocaleString('en-IN')}`}
        />
        <GuardianStatCard
          icon={WalletIcon}
          label="Available Balance (Demo)"
          value={`₹${walletSummary.availableBalance.toLocaleString('en-IN')}`}
          hint={`Min withdrawal: ₹${walletSummary.minimumWithdrawal.toLocaleString('en-IN')}`}
        />
        <GuardianStatCard
          icon={Clock}
          label="Pending Commission"
          value={`₹${walletSummary.pendingCommission.toLocaleString('en-IN')}`}
        />
        <GuardianStatCard
          icon={Banknote}
          label="Total Withdrawals"
          value={`₹${Number(walletSummary.totalWithdrawals ?? walletSummary.withdrawnToDate ?? 0).toLocaleString('en-IN')}`}
        />
      </section>

      {/* A. Earnings Overview & D. Available Balance Card */}
      <section className="gdn-split-grid">
        <div className="gdn-card">
          <div className="gdn-card__header">
            <h2 className="gdn-card__title">Monthly Commission Earnings (Demo)</h2>
          </div>
          <EarningsChart data={monthlyEarnings} />
        </div>

        <div className="gdn-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem' }}>
          <div>
            <span className="gdn-badge gdn-badge--gold" style={{ marginBottom: '0.6rem' }}>
              Available Wallet Balance (Demo)
            </span>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: 'clamp(1.5rem, 2.2vw, 1.85rem)', fontWeight: 600, fontVariantNumeric: 'tabular-nums', color: 'var(--text-heading)' }}>
              ₹{walletSummary.availableBalance.toLocaleString('en-IN')}
            </div>
            <p style={{ fontSize: 'var(--text-body-sm)', color: 'var(--text-secondary)', marginTop: '0.45rem', lineHeight: 'var(--lh-body)' }}>
              Commissions are credited upon Verification Team clearance of completed case reports.
              Pending commission of ₹{walletSummary.pendingCommission.toLocaleString('en-IN')} will
              unlock once active case reports are finalized.
            </p>
          </div>
          <Button to="/guardian/withdrawals" variant="gold" icon={ArrowRight}>
            Request Withdrawal
          </Button>
        </div>
      </section>

      {/* B. Commission History & C. Wallet Transactions */}
      <section className="gdn-card">
        <div className="gdn-card__header">
          <div>
            <h2 className="gdn-card__title">Commission &amp; Wallet Transactions</h2>
          </div>
          <div className="gdn-tabs">
            {['All', 'Credit', 'Withdrawal', 'Pending'].map((tab) => (
              <button
                key={tab}
                type="button"
                className={`gdn-tab ${filterType === tab ? 'gdn-tab--active' : ''}`}
                onClick={() => setFilterType(tab)}
              >
                {tab === 'Credit' ? 'Credits' : tab === 'Withdrawal' ? 'Withdrawals' : tab}
              </button>
            ))}
          </div>
        </div>

        <WalletTransactionTable transactions={filteredTxns} />
      </section>
    </div>
  );
}
