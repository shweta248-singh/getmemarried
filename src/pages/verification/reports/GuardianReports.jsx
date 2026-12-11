import { useMemo, useState } from 'react';
import { FileText, X, ExternalLink, ShieldAlert } from 'lucide-react';
import Button from '../../../components/ui/Button';
import EmptyState from '../../../components/guardian/EmptyState';
import VerificationStatusBadge from '../components/VerificationStatusBadge';
import { useVerification } from '../context/VerificationContext';
import { loadSharedWorkflowState } from '../../../services/sharedDemoWorkflow';
import { INITIAL_COMPLAINTS } from '../../../data/adminMockData';

const REPORT_SECTIONS = [
  'Guardian Reports',
  'User Reports',
  'Fraud Reports',
  'Compliance Reports',
];
const REPORT_FILTERS = ['All Reports', 'Pending Review', 'Reviewed', 'Flagged'];

function mapCaseStatusToReportFilter(caseStatus) {
  if (caseStatus === 'Approved' || caseStatus === 'Declined') return 'Reviewed';
  if (caseStatus === 'Flagged') return 'Flagged';
  return 'Pending Review';
}

export default function GuardianReports() {
  const { cases, investigations } = useVerification();
  const [sectionTab, setSectionTab] = useState('Guardian Reports');
  const [filter, setFilter] = useState('All Reports');
  const [selectedCase, setSelectedCase] = useState(null);

  const sharedComplaints = useMemo(() => {
    const shared = loadSharedWorkflowState();
    const list = [...(shared.complaintsQueue || [])];
    INITIAL_COMPLAINTS.forEach((ic) => {
      if (!list.some((c) => c.id === ic.id)) list.push(ic);
    });
    return list;
  }, []);

  const reportRows = useMemo(() => {
    return cases
      .filter((c) => Boolean(c.guardianReport))
      .map((c) => ({
        caseItem: c,
        reportId: c.guardianReport.id,
        caseId: c.id,
        coupleNames: c.coupleNames,
        guardianName: c.guardian?.name || 'Rahul Sharma',
        recommendation: c.guardianReport.recommendation,
        submittedDate: c.guardianReport.submittedDate || c.submittedDate,
        reportCategoryStatus: mapCaseStatusToReportFilter(c.status),
        rawStatus: c.status,
      }))
      .filter((row) => filter === 'All Reports' || row.reportCategoryStatus === filter)
      .sort((a, b) => String(b.submittedDate).localeCompare(String(a.submittedDate)));
  }, [cases, filter]);

  return (
    <div className="gdn-page">
      <section className="gdn-card">
        <div className="gdn-card__header">
          <div>
            <h2 className="gdn-card__title">
              <FileText size={19} /> Verification Reports Hub
            </h2>
            <p className="gdn-card__subtitle">
              Inspect Guardian Reports, User Safety Reports, Fraud Flags, and Compliance Reviews.
            </p>
          </div>
        </div>

        <div className="gdn-tabs" style={{ marginBottom: '0.75rem' }}>
          {REPORT_SECTIONS.map((sec) => (
            <button
              key={sec}
              type="button"
              className={`gdn-tab ${sectionTab === sec ? 'gdn-tab--active' : ''}`}
              onClick={() => setSectionTab(sec)}
            >
              {sec}
            </button>
          ))}
        </div>

        {sectionTab === 'Guardian Reports' ? (
          <>
            <div className="gdn-tabs" style={{ marginBottom: '1rem' }}>
              {REPORT_FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  className={`gdn-tab ${filter === f ? 'gdn-tab--active' : ''}`}
                  onClick={() => setFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>

            {reportRows.length === 0 ? (
              <EmptyState
                icon={FileText}
                title="No Guardian Reports Found"
                message="No Guardian reports currently match the selected filter."
              />
            ) : (
              <div className="gdn-table-wrap">
                <table className="gdn-table">
                  <thead>
                    <tr>
                      <th>Report ID</th>
                      <th>Case ID</th>
                      <th>Couple</th>
                      <th>Guardian</th>
                      <th>Recommendation</th>
                      <th>Submitted Date</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reportRows.map((row) => (
                      <tr key={row.reportId}>
                        <td>
                          <strong>{row.reportId}</strong>
                        </td>
                        <td>{row.caseId}</td>
                        <td>{row.coupleNames}</td>
                        <td>{row.guardianName}</td>
                        <td>
                          <VerificationStatusBadge status={row.recommendation} />
                        </td>
                        <td>{row.submittedDate}</td>
                        <td>
                          <VerificationStatusBadge status={row.reportCategoryStatus} />
                        </td>
                        <td>
                          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setSelectedCase(row.caseItem)}
                            >
                              Inspect Report
                            </Button>
                            <Button to={`/verification/cases/${row.caseId}`} variant="gold" size="sm">
                              Open Case
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        ) : sectionTab === 'Compliance Reports' ? (
          <div className="gdn-table-wrap">
            <table className="gdn-table">
              <thead>
                <tr>
                  <th>Case ID</th>
                  <th>Couple</th>
                  <th>Officer</th>
                  <th>Audit Summary</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {cases.map((c) => (
                  <tr key={c.id}>
                    <td><strong>{c.id}</strong></td>
                    <td>{c.coupleNames}</td>
                    <td>{c.assignedOfficer?.name || 'Priya Kulkarni'}</td>
                    <td>{c.guardianReport?.observations?.slice(0, 65) || 'KYC & Marriage readiness compliance check'}</td>
                    <td><VerificationStatusBadge status={c.status} /></td>
                    <td>
                      <Button to={`/verification/cases/${c.id}`} variant="outline" size="sm">
                        Audit Case
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="gdn-table-wrap">
            <table className="gdn-table">
              <thead>
                <tr>
                  <th>Report ID</th>
                  <th>Reporter</th>
                  <th>Reported Member</th>
                  <th>Category</th>
                  <th>Details</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {(sectionTab === 'Fraud Reports'
                  ? [
                      ...sharedComplaints.filter((c) =>
                        ['Fake identity', 'Fake Profile', 'Scam', 'Misrepresentation', 'Suspicious activity'].includes(
                          c.category
                        )
                      ),
                      ...investigations.map((i) => ({
                        id: i.id,
                        reporter: 'Verification Team',
                        reportedUser: i.coupleNames,
                        category: i.category || 'Fraud / Integrity Check',
                        description: i.summary,
                        status: i.status,
                      })),
                    ]
                  : sharedComplaints
                ).map((item) => (
                  <tr key={item.id}>
                    <td><strong>{item.id}</strong></td>
                    <td>{item.reporter}</td>
                    <td>{item.reportedUser}</td>
                    <td>
                      <span className="gdn-badge gdn-badge--gold">
                        <ShieldAlert size={11} style={{ marginRight: 4 }} />
                        {item.category}
                      </span>
                    </td>
                    <td style={{ maxWidth: 260 }}>{item.description}</td>
                    <td><VerificationStatusBadge status={item.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Complete Report & Linked Case Modal */}
      {selectedCase && (
        <div
          className="gdn-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedCase(null)}
        >
          <div className="gdn-modal" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '0.85rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span className="gdn-badge gdn-badge--gold">{selectedCase.guardianReport?.id}</span>
                <span className="gdn-badge gdn-badge--muted">{selectedCase.id}</span>
                <VerificationStatusBadge status={selectedCase.status} />
              </div>
              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                aria-label="Close report modal"
              >
                <X size={18} />
              </button>
            </div>

            <h3 style={{ fontSize: '1.3rem', marginBottom: '0.2rem' }}>{selectedCase.coupleNames}</h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
              Guardian: {selectedCase.guardian?.name} ({selectedCase.guardian?.id}) • Submitted{' '}
              {selectedCase.guardianReport?.submittedDate}
            </p>

            <div className="vrf-report-box" style={{ marginBottom: '1rem' }}>
              <div>
                <strong>Contacted Couple?:</strong> {selectedCase.guardianReport?.contacted} (
                {selectedCase.guardianReport?.contactMethod})
              </div>
              <div>
                <strong>Contact Date:</strong> {selectedCase.guardianReport?.contactDate}
              </div>
              <div>
                <strong>Relationship Confirmed?:</strong>{' '}
                {selectedCase.guardianReport?.relationshipConfirmed}
              </div>
              <div>
                <strong>Marriage Intention Confirmed?:</strong>{' '}
                {selectedCase.guardianReport?.marriageIntentionConfirmed}
              </div>
              <div>
                <strong>Concerns Present?:</strong> {selectedCase.guardianReport?.concernsPresent}
              </div>
              <div>
                <strong>Recommendation:</strong> {selectedCase.guardianReport?.recommendation}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.86rem', marginBottom: '1.15rem' }}>
              <div>
                <strong>Observations:</strong>
                <p style={{ color: 'var(--text-secondary)', marginTop: 2 }}>
                  {selectedCase.guardianReport?.observations || '—'}
                </p>
              </div>
              {selectedCase.guardianReport?.concernsRisks && (
                <div>
                  <strong>Concerns &amp; Risks:</strong>
                  <p style={{ color: 'var(--text-secondary)', marginTop: 2 }}>
                    {selectedCase.guardianReport.concernsRisks}
                  </p>
                </div>
              )}
              <div>
                <strong>Guardian Recommendations:</strong>
                <p style={{ color: 'var(--text-secondary)', marginTop: 2 }}>
                  {selectedCase.guardianReport?.recommendationsText || '—'}
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem' }}>
              <Button variant="outline" size="sm" onClick={() => setSelectedCase(null)}>
                Close
              </Button>
              <Button
                to={`/verification/cases/${selectedCase.id}`}
                variant="gold"
                size="sm"
                icon={ExternalLink}
              >
                Open Verification Case
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
