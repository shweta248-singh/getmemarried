import CaseStatusBadge from './CaseStatusBadge';

export default function WalletTransactionTable({ transactions = [] }) {
  if (transactions.length === 0) {
    return (
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
        No transactions match the selected filter.
      </p>
    );
  }

  return (
    <div className="gdn-table-wrap">
      <table className="gdn-table">
        <thead>
          <tr>
            <th>Transaction ID</th>
            <th>Assignment</th>
            <th>Type</th>
            <th>Description</th>
            <th>Amount (Demo)</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((txn) => {
            const isCredit = txn.type === 'Credit' || txn.type === 'Commission';
            const absAmount = Math.abs(Number(txn.amount || 0));
            return (
              <tr key={txn.id}>
                <td>
                  <strong>{txn.id}</strong>
                </td>
                <td>{txn.assignmentId || txn.caseId || '—'}</td>
                <td>
                  <span className={`gdn-badge ${isCredit ? 'gdn-badge--success' : 'gdn-badge--gold'}`}>
                    {isCredit ? 'Credit' : txn.type}
                  </span>
                </td>
                <td>{txn.description}</td>
                <td>
                  <strong>
                    {isCredit ? '+' : '-'}₹{absAmount.toLocaleString('en-IN')}
                  </strong>
                </td>
                <td>{txn.date}</td>
                <td>
                  <CaseStatusBadge status={txn.status} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
