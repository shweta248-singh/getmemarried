import { Sparkles } from 'lucide-react';
import Button from '../../../components/ui/Button';
import AdminStatusBadge from '../components/AdminStatusBadge';
import { useAdmin } from '../context/AdminContext';

export default function EngagementsPage() {
  const { platformEngagements } = useAdmin();

  return (
    <div className="gdn-page">
      <section className="gdn-card">
        <div className="gdn-card__header">
          <div>
            <h2 className="gdn-card__title"><Sparkles size={19} /> GetMe Engage Lifecycle ({platformEngagements.length})</h2>
            <p className="gdn-card__subtitle">End-to-end oversight connecting GetMe Engage couples to Guardians and Verification.</p>
          </div>
          <Button to="/admin/verification" variant="outline" size="sm">Open Verification Cases</Button>
        </div>

        <div className="gdn-table-wrap">
          <table className="gdn-table">
            <thead>
              <tr>
                <th>Engagement ID</th>
                <th>Couple</th>
                <th>Engagement Date</th>
                <th>Status</th>
                <th>Guardian Assignment</th>
                <th>Verification Status</th>
              </tr>
            </thead>
            <tbody>
              {platformEngagements.map((e) => (
                <tr key={e.coupleId}>
                  <td><strong>{e.coupleId}</strong></td>
                  <td><strong>{e.coupleNames}</strong></td>
                  <td>{e.engagementDate || '—'}</td>
                  <td><AdminStatusBadge status={e.caseStatus || e.engagementStatus} /></td>
                  <td>{e.guardianName} ({e.assignmentId})</td>
                  <td><AdminStatusBadge status={e.verificationStatus || 'Awaiting Guardian Report'} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
