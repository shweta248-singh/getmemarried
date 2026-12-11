import { useState } from 'react';
import { CheckSquare, Eye, FileText, X } from 'lucide-react';
import Button from '../../components/ui/Button';
import CaseStatusBadge from '../../components/guardian/CaseStatusBadge';
import { useGuardian } from '../../context/GuardianContext';

export default function CompletedCases() {
  const { completedCases } = useGuardian();
  const [viewModal, setViewModal] = useState(null); // { mode: 'history' | 'report', item }

  return (
    <div className="gdn-page">
      <section className="gdn-card">
        <div className="gdn-card__header">
          <div>
            <h2 className="gdn-card__title">
              <CheckSquare size={19} /> Completed Cases ({completedCases.length})
            </h2>
          </div>
          <span className="gdn-badge gdn-badge--muted">Read-Only Archive</span>
        </div>

        <div className="gdn-table-wrap">
          <table className="gdn-table">
            <thead>
              <tr>
                <th>Case ID</th>
                <th>Couple Names</th>
                <th>Assigned Date</th>
                <th>Completion Date</th>
                <th>Final Report</th>
                <th>Commission Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {completedCases.map((item) => (
                <tr key={item.id}>
                  <td>
                    <strong>{item.caseId}</strong>
                    <span style={{ display: 'block', fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                      {item.assignmentId}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                      <div className="gdn-couple-avatars">
                        <img src={item.partnerAPhoto || '/assets/images/story-couple-1.jpg'} alt="" />
                        <img src={item.partnerBPhoto || '/assets/images/story-couple-2.jpg'} alt="" />
                      </div>
                      <div>
                        <strong style={{ display: 'block' }}>{item.coupleNames}</strong>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          {item.location}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td>{item.assignmentDate || '—'}</td>
                  <td>{item.completionDate || item.completedDate || '—'}</td>
                  <td>
                    <CaseStatusBadge status={item.finalReportStatus || item.finalStatus || 'Completed'} />
                  </td>
                  <td>
                    <div>
                      <strong style={{ display: 'block', marginBottom: 2 }}>
                        ₹{Number(item.commissionAmount ?? 0).toLocaleString('en-IN')}
                      </strong>
                      <CaseStatusBadge status={item.commissionStatus || 'Paid to Wallet'} />
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      <Button
                        variant="outline"
                        size="sm"
                        icon={Eye}
                        iconPosition="left"
                        onClick={() => setViewModal({ mode: 'history', item })}
                      >
                        History
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        icon={FileText}
                        iconPosition="left"
                        onClick={() => setViewModal({ mode: 'report', item })}
                      >
                        Report
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {viewModal && (
        <div className="gdn-modal-backdrop" role="dialog" aria-modal="true" onClick={() => setViewModal(null)}>
          <div className="gdn-modal" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
              <span className="gdn-badge gdn-badge--gold">
                {viewModal.mode === 'history' ? `Case History • ${viewModal.item.caseId}` : `Final Report • ${viewModal.item.finalReportId}`}
              </span>
              <button type="button" onClick={() => setViewModal(null)} aria-label="Close">
                <X size={18} />
              </button>
            </div>
            <h3 style={{ fontSize: '1.3rem', marginBottom: '0.35rem' }}>{viewModal.item.coupleNames}</h3>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: '0.9rem' }}>
              {viewModal.item.location || 'India'} • Completed {viewModal.item.completionDate || viewModal.item.completedDate || '—'} (Read-Only)
            </p>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              {viewModal.item.summary || viewModal.item.reportSummary}
            </p>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <CaseStatusBadge status={viewModal.item.finalReportStatus} />
              <CaseStatusBadge status={viewModal.item.commissionStatus} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
