import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FileText, X } from 'lucide-react';
import ReportForm from '../../components/guardian/ReportForm';
import ReportHistoryTable from '../../components/guardian/ReportHistoryTable';
import CaseStatusBadge from '../../components/guardian/CaseStatusBadge';
import { useGuardian } from '../../context/GuardianContext';

export default function Reports() {
  const { couples, reports, submitReport } = useGuardian();
  const [searchParams] = useSearchParams();
  const defaultCoupleId = searchParams.get('couple') || '';
  const [selectedReport, setSelectedReport] = useState(null);

  return (
    <div className="gdn-page">
      <ReportForm
        couples={couples}
        defaultCoupleId={defaultCoupleId}
        onSubmitReport={submitReport}
      />

      <section className="gdn-card">
        <div className="gdn-card__header">
          <div>
            <h2 className="gdn-card__title">
              <FileText size={19} /> Submitted Reports History ({reports.length})
            </h2>
            <p className="gdn-card__subtitle">
              Click View on any report to inspect full observations and recommendations.
            </p>
          </div>
        </div>

        <ReportHistoryTable reports={reports} onSelectReport={setSelectedReport} />
      </section>

      {/* Report Detail Modal */}
      {selectedReport && (
        <div className="gdn-modal-backdrop" role="dialog" aria-modal="true" onClick={() => setSelectedReport(null)}>
          <div className="gdn-modal" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.9rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                <span className="gdn-badge gdn-badge--gold">{selectedReport.id}</span>
                <CaseStatusBadge status={selectedReport.status} />
              </div>
              <button type="button" onClick={() => setSelectedReport(null)} aria-label="Close report">
                <X size={18} />
              </button>
            </div>

            <h3 style={{ fontSize: '1.3rem', marginBottom: '0.25rem' }}>{selectedReport.coupleNames}</h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
              {selectedReport.assignmentId} • Submitted {selectedReport.submittedDate} •{' '}
              {selectedReport.contactMethod} ({selectedReport.contactDate})
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.86rem' }}>
              <div>
                <strong>Relationship Confirmed:</strong> {selectedReport.relationshipConfirmed} •{' '}
                <strong>Marriage Intent Confirmed:</strong> {selectedReport.marriageIntentionConfirmed}
              </div>
              <div>
                <strong>Progressing Positively:</strong> {selectedReport.progressingPositively} •{' '}
                <strong>Counselling Required:</strong> {selectedReport.counsellingRequired}
              </div>
              <div>
                <strong>Guardian Recommendation:</strong>{' '}
                <CaseStatusBadge status={selectedReport.recommendation} />
              </div>
              <div>
                <strong>Observations:</strong>
                <p style={{ color: 'var(--text-secondary)', marginTop: 2 }}>{selectedReport.observations}</p>
              </div>
              {selectedReport.counsellingDetails && (
                <div>
                  <strong>Counselling Details:</strong>
                  <p style={{ color: 'var(--text-secondary)', marginTop: 2 }}>{selectedReport.counsellingDetails}</p>
                </div>
              )}
              {selectedReport.concernsRisks && (
                <div>
                  <strong>Concerns &amp; Risks:</strong>
                  <p style={{ color: 'var(--text-secondary)', marginTop: 2 }}>{selectedReport.concernsRisks}</p>
                </div>
              )}
              <div>
                <strong>Recommendations Summary:</strong>
                <p style={{ color: 'var(--text-secondary)', marginTop: 2 }}>{selectedReport.recommendationsText}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
