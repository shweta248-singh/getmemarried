import { useMemo, useState } from 'react';
import { Users, Mail, Phone, MapPin, X } from 'lucide-react';
import CoupleCard from '../../components/guardian/CoupleCard';
import EmptyState from '../../components/guardian/EmptyState';
import { useGuardian } from '../../context/GuardianContext';

export default function Couples() {
  const { couples, globalSearchQuery } = useGuardian();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [reportFilter, setReportFilter] = useState('All');
  const [contactTarget, setContactTarget] = useState(null);

  const q = (search || globalSearchQuery).trim().toLowerCase();

  const filtered = useMemo(() => {
    return couples.filter((c) => {
      if (statusFilter !== 'All' && c.caseStatus !== statusFilter) return false;
      if (reportFilter !== 'All' && c.reportStatus !== reportFilter) return false;
      if (q) {
        const hay = `${c.coupleNames} ${c.assignmentId} ${c.caseId} ${c.location}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [couples, statusFilter, reportFilter, q]);

  return (
    <div className="gdn-page">
      <section className="gdn-card">
        <div className="gdn-card__header">
          <div>
            <h2 className="gdn-card__title">
              <Users size={19} /> My Assigned Couples ({filtered.length})
            </h2>
            <p className="gdn-card__subtitle">
              Track relationship guidance, contact dates, follow-ups, and report submissions.
            </p>
          </div>
        </div>

        <div className="gdn-form-grid dater-form-grid--3">
          <div className="gdn-field">
            <label htmlFor="cpl-search">Search Couples</label>
            <input
              id="cpl-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Names, assignment ID, location..."
            />
          </div>

          <div className="gdn-field">
            <label htmlFor="cpl-status">Relationship Status</label>
            <select
              id="cpl-status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Newly Accepted">Newly Accepted</option>
              <option value="Contact Pending">Contact Pending</option>
              <option value="Contacted">Contacted</option>
              <option value="Counselling In Progress">Counselling In Progress</option>
              <option value="Under Verification">Under Verification</option>
            </select>
          </div>

          <div className="gdn-field">
            <label htmlFor="cpl-report">Report Status</label>
            <select
              id="cpl-report"
              value={reportFilter}
              onChange={(e) => setReportFilter(e.target.value)}
            >
              <option value="All">All Report Statuses</option>
              <option value="Report Pending">Report Pending</option>
              <option value="Submitted">Submitted</option>
            </select>
          </div>
        </div>
      </section>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No Matching Couples"
          message="Accept a new assignment or clear filters to view assigned couples."
        />
      ) : (
        <div className="gdn-cards-grid">
          {filtered.map((c) => (
            <CoupleCard key={c.id} couple={c} onContactInfo={setContactTarget} />
          ))}
        </div>
      )}

      {/* Contact Information Placeholder Modal */}
      {contactTarget && (
        <div className="gdn-modal-backdrop" role="dialog" aria-modal="true" onClick={() => setContactTarget(null)}>
          <div className="gdn-modal gdn-modal--sm" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
              <h3 style={{ fontSize: '1.2rem' }}>Couple Contact Details (Demo)</h3>
              <button type="button" onClick={() => setContactTarget(null)} aria-label="Close">
                <X size={18} />
              </button>
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '0.85rem' }}>
              <MapPin size={13} style={{ display: 'inline', marginRight: 4 }} />
              {contactTarget.location}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[contactTarget.partnerA, contactTarget.partnerB].map((p) => (
                <div
                  key={p.name}
                  style={{
                    padding: '0.8rem',
                    borderRadius: '10px',
                    backgroundColor: 'var(--bg-page)',
                    border: '1px solid var(--color-border-light)',
                    fontSize: '0.84rem',
                  }}
                >
                  <strong style={{ display: 'block', marginBottom: '0.3rem', color: 'var(--text-heading)' }}>
                    {p.name}
                  </strong>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)' }}>
                    <Mail size={13} /> <span>{p.email}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                    <Phone size={13} /> <span>{p.phone}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
