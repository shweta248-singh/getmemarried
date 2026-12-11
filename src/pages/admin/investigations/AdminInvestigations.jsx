import { SearchCheck } from 'lucide-react';
import Button from '../../../components/ui/Button';
import AdminStatusBadge from '../components/AdminStatusBadge';
import { useAdmin } from '../context/AdminContext';

export default function AdminInvestigations() {
  const { verificationData, complaints } = useAdmin();

  const escalatedComplaints = complaints.filter(
    (c) => c.status === 'Escalated' || c.status === 'Under Investigation'
  );

  return (
    <div className="gdn-page">
      <section className="gdn-card">
        <div className="gdn-card__header">
          <div>
            <h2 className="gdn-card__title">
              <SearchCheck size={19} /> Verification &amp; Platform Investigations
            </h2>
            <p className="gdn-card__subtitle">
              Unified view of flagged Verification cases alongside escalated safety complaints.
            </p>
          </div>
          <Button to="/admin/reports" variant="outline" size="sm">
            Open Safety Complaints
          </Button>
        </div>

        <h3 style={{ fontSize: '1.02rem', marginBottom: '0.6rem' }}>
          Verification Desk Investigations ({verificationData.investigations.length})
        </h3>
        <div className="gdn-table-wrap" style={{ marginBottom: '1.25rem' }}>
          <table className="gdn-table">
            <thead>
              <tr>
                <th>Investigation ID</th>
                <th>Couple</th>
                <th>Case Ref</th>
                <th>Reason</th>
                <th>Officer</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {verificationData.investigations.map((inv) => (
                <tr key={inv.id}>
                  <td><strong>{inv.id}</strong></td>
                  <td>{inv.coupleNames}</td>
                  <td>{inv.vrfCaseId}</td>
                  <td style={{ maxWidth: '280px' }}>{inv.reason}</td>
                  <td>{inv.assignedOfficer}</td>
                  <td><AdminStatusBadge status={inv.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 style={{ fontSize: '1.02rem', marginBottom: '0.6rem' }}>
          Active Safety Complaints Under Investigation / Escalation ({escalatedComplaints.length})
        </h3>
        <div className="gdn-table-wrap">
          <table className="gdn-table">
            <thead>
              <tr>
                <th>Report ID</th>
                <th>Reported User</th>
                <th>Category</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {escalatedComplaints.map((c) => (
                <tr key={c.id}>
                  <td><strong>{c.id}</strong></td>
                  <td>{c.reportedUser}</td>
                  <td>{c.category}</td>
                  <td><AdminStatusBadge status={c.priority} /></td>
                  <td><AdminStatusBadge status={c.status} /></td>
                  <td>
                    <Button to={`/admin/reports/${c.id}`} variant="gold" size="sm">
                      Open Case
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
