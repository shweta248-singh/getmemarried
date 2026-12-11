import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Briefcase, Eye, FileText } from 'lucide-react';
import Button from '../../components/ui/Button';
import CaseStatusBadge from '../../components/guardian/CaseStatusBadge';
import EmptyState from '../../components/guardian/EmptyState';
import { useGuardian } from '../../context/GuardianContext';

const STATUS_FILTERS = [
  'All',
  'Newly Accepted',
  'Contact Pending',
  'Contacted',
  'Counselling In Progress',
  'Report Pending',
  'Under Verification',
];

export default function ActiveCases() {
  const { couples, globalSearchQuery } = useGuardian();
  const [activeStatus, setActiveStatus] = useState('All');
  const navigate = useNavigate();

  const q = globalSearchQuery.trim().toLowerCase();

  const filtered = useMemo(() => {
    return couples.filter((c) => {
      if (c.caseStatus === 'Completed') return false;
      if (activeStatus !== 'All') {
        if (activeStatus === 'Report Pending') {
          if (c.reportStatus !== 'Report Pending' && c.caseStatus !== 'Report Pending') return false;
        } else if (c.caseStatus !== activeStatus) {
          return false;
        }
      }
      if (q) {
        const hay = `${c.caseId} ${c.assignmentId} ${c.coupleNames} ${c.location}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [couples, activeStatus, q]);

  return (
    <div className="gdn-page">
      <section className="gdn-card">
        <div className="gdn-card__header">
          <div>
            <h2 className="gdn-card__title">
              <Briefcase size={19} /> Active Cases ({filtered.length})
            </h2>
            <p className="gdn-card__subtitle">
              Monitor accepted assignments, follow-up dates, and pending counselling actions.
            </p>
          </div>
        </div>

        <div className="gdn-tabs" style={{ marginBottom: '1.2rem' }}>
          {STATUS_FILTERS.map((st) => (
            <button
              key={st}
              type="button"
              className={`gdn-tab ${activeStatus === st ? 'gdn-tab--active' : ''}`}
              onClick={() => setActiveStatus(st)}
            >
              {st}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={Briefcase}
            title="No Cases in This Status"
            message="Switch status tabs or accept new couple assignments to view active cases."
          />
        ) : (
          <div className="gdn-table-wrap">
            <table className="gdn-table">
              <thead>
                <tr>
                  <th>Case ID</th>
                  <th>Couple Name</th>
                  <th>Start Date</th>
                  <th>Current Progress</th>
                  <th>Last Contacted</th>
                  <th>Next Follow-up</th>
                  <th>Pending Actions</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => (
                  <tr key={c.id}>
                    <td>
                      <strong>{c.caseId}</strong>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                        <div className="gdn-couple-avatars">
                          <img src={c.partnerA.photo} alt={c.partnerA.name} />
                          <img src={c.partnerB.photo} alt={c.partnerB.name} />
                        </div>
                        <div>
                          <strong style={{ display: 'block' }}>{c.coupleNames}</strong>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                            {c.assignmentId}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td>{c.assignedDate}</td>
                    <td>
                      <CaseStatusBadge status={c.caseStatus} />
                    </td>
                    <td>{c.lastContactDate}</td>
                    <td>{c.nextFollowUpDate}</td>
                    <td>
                      <CaseStatusBadge
                        status={c.reportStatus === 'Report Pending' ? 'Report Pending' : c.followUpStatus}
                      />
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.4rem' }}>
                        <Button
                          variant="outline"
                          size="sm"
                          icon={Eye}
                          iconPosition="left"
                          onClick={() => navigate(`/guardian/couples/${c.id}`)}
                        >
                          View Case
                        </Button>
                        <Button
                          variant="gold"
                          size="sm"
                          icon={FileText}
                          iconPosition="left"
                          onClick={() => navigate(`/guardian/reports?couple=${c.id}`)}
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
        )}
      </section>
    </div>
  );
}
