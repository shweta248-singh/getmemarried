import CaseStatusBadge from './CaseStatusBadge';

export default function ReportHistoryTable({ reports = [], onSelectReport }) {
  if (reports.length === 0) {
    return (
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
        No progress reports submitted yet.
      </p>
    );
  }

  return (
    <div className="gdn-table-wrap">
      <table className="gdn-table">
        <thead>
          <tr>
            <th>Report ID</th>
            <th>Couple / Assignment</th>
            <th>Contact</th>
            <th>Recommendation</th>
            <th>Submitted</th>
            <th>Status</th>
            {onSelectReport && <th>Details</th>}
          </tr>
        </thead>
        <tbody>
          {reports.map((rpt) => (
            <tr key={rpt.id}>
              <td>
                <strong>{rpt.id}</strong>
              </td>
              <td>
                <div>
                  <strong style={{ display: 'block' }}>{rpt.coupleNames}</strong>
                  <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                    {rpt.assignmentId}
                  </span>
                </div>
              </td>
              <td>
                {rpt.contactMethod} ({rpt.contactDate})
              </td>
              <td>{rpt.recommendation}</td>
              <td>{rpt.submittedDate}</td>
              <td>
                <CaseStatusBadge status={rpt.status} />
              </td>
              {onSelectReport && (
                <td>
                  <button
                    type="button"
                    onClick={() => onSelectReport(rpt)}
                    style={{
                      color: 'var(--text-accent-gold)',
                      fontWeight: 600,
                      fontSize: '0.82rem',
                      textDecoration: 'underline',
                    }}
                  >
                    View
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
