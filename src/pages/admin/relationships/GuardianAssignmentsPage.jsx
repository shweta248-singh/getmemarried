import { ClipboardList } from 'lucide-react';
import AdminStatusBadge from '../components/AdminStatusBadge';
import { useAdmin } from '../context/AdminContext';

export default function GuardianAssignmentsPage() {
  const { guardianData } = useAdmin();

  return (
    <div className="gdn-page">
      <section className="gdn-card">
        <div className="gdn-card__header">
          <div>
            <h2 className="gdn-card__title"><ClipboardList size={19} /> Guardian Assignments ({guardianData.assignments.length})</h2>
            <p className="gdn-card__subtitle">Monitor Guardian assignment acceptance and structured progress report completion across couples.</p>
          </div>
        </div>

        <div className="gdn-table-wrap">
          <table className="gdn-table">
            <thead>
              <tr>
                <th>Assignment ID</th>
                <th>Guardian</th>
                <th>Couple</th>
                <th>Assigned Date</th>
                <th>Assignment Status</th>
                <th>Report Status</th>
              </tr>
            </thead>
            <tbody>
              {guardianData.assignments.map((a) => {
                const linkedCouple = guardianData.couples.find((c) => c.assignmentId === a.id);
                const reportStatus = linkedCouple?.reportStatus || (a.status === 'Accepted' ? 'Report Pending' : 'Awaiting Acceptance');
                return (
                  <tr key={a.id}>
                    <td><strong>{a.id}</strong></td>
                    <td>{guardianData.profile.fullName} ({guardianData.profile.id})</td>
                    <td><strong>{a.coupleNames}</strong></td>
                    <td>{a.assignedDate}</td>
                    <td><AdminStatusBadge status={a.status} /></td>
                    <td><AdminStatusBadge status={reportStatus} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
