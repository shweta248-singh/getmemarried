import { Wallet } from 'lucide-react';
import Button from '../../../components/ui/Button';
import { useAdmin } from '../context/AdminContext';

export default function WalletManagement() {
  const { unifiedWallets } = useAdmin();

  return (
    <div className="gdn-page">
      <section className="gdn-card">
        <div className="gdn-card__header">
          <div>
            <h2 className="gdn-card__title"><Wallet size={19} /> Role Wallets Overview</h2>
          </div>
          <Button to="/admin/withdrawals" variant="gold" size="sm">Process Withdrawals</Button>
        </div>

        <div className="gdn-table-wrap">
          <table className="gdn-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Total Earnings</th>
                <th>Available Balance</th>
                <th>Pending Balance</th>
                <th>Total Withdrawals</th>
                <th>Profile</th>
              </tr>
            </thead>
            <tbody>
              {unifiedWallets.map((w) => (
                <tr key={w.userId}>
                  <td>
                    <strong>{w.userName}</strong>
                    <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {w.userId}
                    </span>
                  </td>
                  <td>{w.role}</td>
                  <td><strong>₹{w.totalEarnings.toLocaleString('en-IN')}</strong></td>
                  <td>
                    <strong style={{ color: 'var(--color-success)' }}>
                      ₹{w.availableBalance.toLocaleString('en-IN')}
                    </strong>
                  </td>
                  <td>₹{w.pendingBalance.toLocaleString('en-IN')}</td>
                  <td>₹{w.totalWithdrawals.toLocaleString('en-IN')}</td>
                  <td>
                    <Button to={`/admin/users/${w.userId}`} variant="outline" size="sm">
                      View User
                    </Button>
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
