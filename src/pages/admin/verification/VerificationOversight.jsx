import { useState } from 'react';
import { FolderCheck, Eye, ShieldAlert, X, CheckCircle2 } from 'lucide-react';
import Button from '../../../components/ui/Button';
import AdminStatusBadge from '../components/AdminStatusBadge';
import { useAdmin } from '../context/AdminContext';

export default function VerificationOversight() {
  const { verificationData, overrideVerificationDecision } = useAdmin();
  const [inspectCase, setInspectCase] = useState(null);
  const [overrideTarget, setOverrideTarget] = useState(null);
  const [overrideDecision, setOverrideDecision] = useState('Approved');
  const [overrideReason, setOverrideReason] = useState('');
  const [overrideError, setOverrideError] = useState('');
  const [toast, setToast] = useState('');

  const handleOverrideSubmit = (e) => {
    e.preventDefault();
    if (overrideReason.trim().length < 8) {
      setOverrideError('Administrative override strictly requires a reason (8+ characters).');
      return;
    }
    overrideVerificationDecision({
      vrfCaseId: overrideTarget.id,
      overrideDecision,
      reason: overrideReason.trim(),
    });
    setToast(`Logged Admin Override on ${overrideTarget.id} while preserving original officer record.`);
    setOverrideTarget(null);
    setOverrideReason('');
    setOverrideError('');
    setTimeout(() => setToast(''), 4000);
  };

  return (
    <div className="gdn-page">
      <div className="adm-demo-banner">
        <ShieldAlert size={16} style={{ color: 'var(--color-champagne-gold)', flexShrink: 0 }} />
        <span>
          <strong>Oversight Accountability Rule:</strong> Original Verification Officer decisions remain
          immutable. Any Super Admin override is stored separately with mandatory reason &amp; Audit Log ID.
        </span>
      </div>

      {toast && (
        <div className="gdn-toast" role="status">
          <CheckCircle2 size={17} /> <span>{toast}</span>
        </div>
      )}

      <section className="gdn-card">
        <div className="gdn-card__header">
          <div>
            <h2 className="gdn-card__title">
              <FolderCheck size={19} /> Verification Case Oversight ({verificationData.cases.length})
            </h2>
            <p className="gdn-card__subtitle">
              Full visibility into Guardian reports, Verification Officer decisions, and escalations.
            </p>
          </div>
        </div>

        <div className="gdn-table-wrap">
          <table className="gdn-table">
            <thead>
              <tr>
                <th>Case &amp; Couple</th>
                <th>Guardian &amp; Officer</th>
                <th>Officer Decision</th>
                <th>Effective Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {verificationData.cases.map((c) => (
                <tr key={c.id}>
                  <td>
                    <div className="adm-cell-stack">
                      <strong>{c.coupleNames}</strong>
                      <span className="adm-cell-sub">{c.id} • {c.submittedDate}</span>
                    </div>
                  </td>
                  <td>
                    <div className="adm-cell-stack">
                      <span>{c.guardian?.name || '—'}</span>
                      <span className="adm-cell-sub">{c.assignedOfficer?.name} ({c.assignedOfficer?.id})</span>
                    </div>
                  </td>
                  <td><AdminStatusBadge status={c.status} /></td>
                  <td>
                    <AdminStatusBadge status={c.effectiveStatus} />
                    {c.adminOverrides?.length > 0 && (
                      <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-accent-gold)', marginTop: 2 }}>
                        Overridden ({c.adminOverrides.length})
                      </span>
                    )}
                  </td>
                  <td>
                    <div className="adm-actions-row">
                      <Button variant="outline" size="sm" icon={Eye} onClick={() => setInspectCase(c)}>
                        Inspect
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setOverrideTarget(c);
                          setOverrideDecision('Flagged');
                        }}
                      >
                        Log Override
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Case Inspector Modal */}
      {inspectCase && (
        <div className="gdn-modal-backdrop" role="dialog" aria-modal="true" onClick={() => setInspectCase(null)}>
          <div className="gdn-modal" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
              <div>
                <span className="gdn-badge gdn-badge--gold">{inspectCase.id}</span>
                <h3 style={{ fontSize: '1.28rem', marginTop: '0.2rem' }}>{inspectCase.coupleNames}</h3>
              </div>
              <button type="button" onClick={() => setInspectCase(null)} aria-label="Close">
                <X size={18} />
              </button>
            </div>

            <div className="vrf-report-box" style={{ marginBottom: '0.9rem' }}>
              <div><strong>Guardian Report ({inspectCase.guardianReport?.id}):</strong> {inspectCase.guardianReport?.recommendation}</div>
              <div><strong>Officer Decision:</strong> {inspectCase.status}</div>
              <div><strong>Marriage Intent Confirmed:</strong> {inspectCase.guardianReport?.marriageIntentionConfirmed}</div>
              <div><strong>Concerns Present:</strong> {inspectCase.guardianReport?.concernsPresent}</div>
            </div>

            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.9rem' }}>
              <strong>Guardian Observations:</strong> {inspectCase.guardianReport?.observations || '—'}
            </p>

            <strong style={{ fontSize: '0.86rem', display: 'block', marginBottom: '0.4rem' }}>
              Officer Verification History
            </strong>
            {(inspectCase.verificationHistory || []).map((vh) => (
              <div key={vh.id} style={{ padding: '0.5rem 0.75rem', borderRadius: '8px', backgroundColor: 'var(--bg-page)', marginBottom: '0.4rem', fontSize: '0.81rem' }}>
                <strong>{vh.action}</strong> ({vh.officer}, {vh.date}) — {vh.note}
              </div>
            ))}

            {inspectCase.adminOverrides?.length > 0 && (
              <>
                <strong style={{ fontSize: '0.86rem', display: 'block', marginTop: '0.8rem', marginBottom: '0.4rem', color: 'var(--text-accent-gold)' }}>
                  Logged Super Admin Overrides
                </strong>
                {inspectCase.adminOverrides.map((ov) => (
                  <div key={ov.id} style={{ padding: '0.55rem 0.75rem', borderRadius: '8px', backgroundColor: 'var(--color-gold-tint)', fontSize: '0.81rem', marginBottom: '0.4rem' }}>
                    <strong>{ov.overrideDecision}</strong> by {ov.adminId} ({ov.date}) — Reason: {ov.reason} (Original: {ov.originalDecision})
                  </div>
                ))}
              </>
            )}
          </div>
        </div>
      )}

      {/* Mandatory Audited Admin Override Modal */}
      {overrideTarget && (
        <div className="gdn-modal-backdrop" role="dialog" aria-modal="true" onClick={() => setOverrideTarget(null)}>
          <div className="gdn-modal gdn-modal--sm" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.35rem' }}>
              Audited Override — {overrideTarget.id}
            </h3>
            <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', marginBottom: '0.85rem' }}>
              Original officer status (<strong>{overrideTarget.status}</strong>) will stay preserved for
              accountability.
            </p>
            <form onSubmit={handleOverrideSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="gdn-field">
                <label htmlFor="adm-ovr-dec">Override Status *</label>
                <select id="adm-ovr-dec" value={overrideDecision} onChange={(e) => setOverrideDecision(e.target.value)}>
                  <option value="Approved">Approved</option>
                  <option value="Declined">Declined</option>
                  <option value="Flagged">Flagged</option>
                </select>
              </div>
              <div className="gdn-field">
                <label htmlFor="adm-ovr-reason">Mandatory Override Audit Reason *</label>
                <textarea
                  id="adm-ovr-reason"
                  rows="3"
                  value={overrideReason}
                  onChange={(e) => {
                    setOverrideReason(e.target.value);
                    setOverrideError('');
                  }}
                  placeholder="Document executive justification for this decision override..."
                />
                {overrideError && <span className="gdn-error">{overrideError}</span>}
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                <Button type="button" variant="outline" size="sm" onClick={() => setOverrideTarget(null)}>
                  Cancel
                </Button>
                <Button type="submit" variant="gold" size="sm">
                  Log Override &amp; Audit
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
