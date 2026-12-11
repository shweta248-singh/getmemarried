import { useSearchParams } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';
import EscalationForm from '../../components/guardian/EscalationForm';
import CaseStatusBadge from '../../components/guardian/CaseStatusBadge';
import { useGuardian } from '../../context/GuardianContext';

export default function Escalations() {
  const { couples, escalations, submitEscalation } = useGuardian();
  const [searchParams] = useSearchParams();
  const defaultCoupleId = searchParams.get('couple') || '';

  return (
    <div className="gdn-page">
      <EscalationForm
        couples={couples}
        defaultCoupleId={defaultCoupleId}
        onSubmitEscalation={submitEscalation}
      />

      <section className="gdn-card">
        <div className="gdn-card__header">
          <div>
            <h2 className="gdn-card__title">
              <AlertTriangle size={19} /> Escalation History ({escalations.length})
            </h2>
          </div>
        </div>

        <div className="gdn-table-wrap">
          <table className="gdn-table">
            <thead>
              <tr>
                <th>Escalation ID</th>
                <th>Couple</th>
                <th>Category</th>
                <th>Priority</th>
                <th>Submitted</th>
                <th>Status</th>
                <th>Verification Review</th>
              </tr>
            </thead>
            <tbody>
              {escalations.map((esc) => (
                <tr key={esc.id}>
                  <td>
                    <strong>{esc.id}</strong>
                  </td>
                  <td>
                    <div>
                      <strong style={{ display: 'block' }}>{esc.coupleNames}</strong>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        {esc.description.slice(0, 58)}...
                      </span>
                    </div>
                  </td>
                  <td>{esc.category}</td>
                  <td>
                    <CaseStatusBadge status={esc.priority} />
                  </td>
                  <td>{esc.submittedDate}</td>
                  <td>
                    <CaseStatusBadge status={esc.status} />
                  </td>
                  <td>{esc.verificationStatus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
