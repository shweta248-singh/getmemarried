import { useState } from 'react';
import { Banknote, CheckCircle2, Eye, X } from 'lucide-react';
import Button from '../../../components/ui/Button';
import AdminStatusBadge from '../components/AdminStatusBadge';
import AdminActionModal from '../components/AdminActionModal';
import { useAdmin } from '../context/AdminContext';

export default function AdminWithdrawals() {
  const { unifiedWithdrawals, unifiedWallets, processWithdrawalAction } = useAdmin();
  const [inspectWdr, setInspectWdr] = useState(null);
  const [pendingAction, setPendingAction] = useState(null); // { wdr, targetStatus }
  const [toast, setToast] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleConfirm = async (reason) => {
    const actionTarget = pendingAction;
    if (!actionTarget) return;
    const res = await processWithdrawalAction({
      withdrawalId: actionTarget.wdr.id,
      targetStatus: actionTarget.targetStatus,
      reason,
    });
    setPendingAction(null);
    if (res?.ok) {
      setErrorMsg('');
      setToast(
        `Withdrawal ${actionTarget.wdr.id} updated to ${actionTarget.targetStatus} in shared local state (no real bank payout performed).`
      );
      setTimeout(() => setToast(''), 4500);
    } else {
      setErrorMsg(res.error);
    }
  };

  return (
    <div className="gdn-page">
      {toast && (
        <div className="gdn-toast" role="status">
          <CheckCircle2 size={17} /> <span>{toast}</span>
        </div>
      )}
      {errorMsg && (
        <div className="gdn-error" style={{ padding: '0.75rem 1rem', borderRadius: '8px', backgroundColor: 'var(--color-error-bg)' }}>
          {errorMsg}
        </div>
      )}

      <section className="gdn-card">
        <div className="gdn-card__header">
          <div>
            <h2 className="gdn-card__title"><Banknote size={19} /> Withdrawal Requests ({unifiedWithdrawals.length})</h2>
            <p className="gdn-card__subtitle">
              Unified queue receiving withdrawal requests submitted from Guardian and Verification Team portals.
            </p>
          </div>
        </div>

        <div className="gdn-table-wrap">
          <table className="gdn-table">
            <thead>
              <tr>
                <th>Withdrawal</th>
                <th>Member</th>
                <th>Amount &amp; Method</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {unifiedWithdrawals.map((w) => {
                const userName = w.guardianName || w.officerName || w.accountHolder || 'Member';
                const role = w.requesterRole || 'Guardian';
                const method =
                  w.method || `${w.bankName || 'Bank Transfer'} (${w.accountMasked || 'Demo'})`;
                const isPending = [
                  'Pending',
                  'Pending Approval',
                  'Pending Admin Review',
                ].includes(w.status);
                const isFinalized = w.status === 'Paid' || w.status === 'Declined' || w.status === 'Rejected';

                return (
                  <tr key={w.id}>
                    <td>
                      <div className="adm-cell-stack">
                        <strong>{w.id}</strong>
                        <span className="adm-cell-sub" style={{ whiteSpace: 'nowrap' }}>{w.requestDate || w.date || '—'}</span>
                      </div>
                    </td>
                    <td>
                      <div className="adm-cell-stack">
                        <strong>{userName}</strong>
                        <span className="adm-cell-sub">{role}</span>
                      </div>
                    </td>
                    <td>
                      <div className="adm-cell-stack">
                        <strong>₹{Number(w.amount).toLocaleString('en-IN')}</strong>
                        <span className="adm-cell-sub">{method}</span>
                      </div>
                    </td>
                    <td><AdminStatusBadge status={w.status} /></td>
                    <td>
                      <div className="adm-actions-row">
                        <Button variant="ghost" size="sm" icon={Eye} onClick={() => setInspectWdr(w)}>
                          View
                        </Button>
                        {isPending && (
                          <Button
                            variant="gold"
                            size="sm"
                            onClick={() => setPendingAction({ wdr: w, targetStatus: 'Approved' })}
                          >
                            Approve
                          </Button>
                        )}
                        {(isPending || w.status === 'Approved') && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setPendingAction({ wdr: w, targetStatus: 'Processing' })}
                          >
                            Processing
                          </Button>
                        )}
                        {!isFinalized && (
                          <>
                            <Button
                              variant="primary"
                              size="sm"
                              onClick={() => setPendingAction({ wdr: w, targetStatus: 'Paid' })}
                            >
                              Mark Paid
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setPendingAction({ wdr: w, targetStatus: 'Declined' })}
                            >
                              Decline
                            </Button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {inspectWdr && (
        <div className="gdn-modal-backdrop" role="dialog" aria-modal="true" onClick={() => setInspectWdr(null)}>
          <div className="gdn-modal gdn-modal--sm" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
              <h3 style={{ fontSize: '1.2rem' }}>Withdrawal Request {inspectWdr.id}</h3>
              <button type="button" onClick={() => setInspectWdr(null)} aria-label="Close">
                <X size={18} />
              </button>
            </div>
            <div className="vrf-report-box" style={{ marginBottom: '0.85rem' }}>
              <div><strong>Requester:</strong> {inspectWdr.guardianName || inspectWdr.officerName || inspectWdr.accountHolder} ({inspectWdr.requesterRole || 'Guardian'})</div>
              <div><strong>Amount:</strong> ₹{Number(inspectWdr.amount).toLocaleString('en-IN')}</div>
              <div><strong>Destination:</strong> {inspectWdr.destinationDetail || `${inspectWdr.bankName} ${inspectWdr.accountMasked} (${inspectWdr.ifsc})`}</div>
              <div><strong>Current Status:</strong> <AdminStatusBadge status={inspectWdr.status} /></div>
              <div><strong>Admin Notes:</strong> {inspectWdr.adminNotes || '—'}</div>
              <div>
                <strong>Role Wallet Earnings Total:</strong> ₹
                {(
                  unifiedWallets.find((wl) => wl.role === (inspectWdr.requesterRole || 'Guardian'))
                    ?.totalEarnings || 0
                ).toLocaleString('en-IN')}
              </div>
            </div>
          </div>
        </div>
      )}

      <AdminActionModal
        open={Boolean(pendingAction)}
        title={`Confirm Withdrawal ${pendingAction?.wdr?.id} → ${pendingAction?.targetStatus}`}
        message={
          pendingAction?.targetStatus === 'Declined'
            ? 'Declining restores reserved balance to the member wallet and requires a mandatory decline reason.'
            : `Mark ₹${Number(pendingAction?.wdr?.amount || 0).toLocaleString('en-IN')} as ${pendingAction?.targetStatus} in demonstration state? Duplicate processing is blocked.`
        }
        confirmLabel={`Confirm ${pendingAction?.targetStatus}`}
        requireReason={true}
        reasonLabel={
          pendingAction?.targetStatus === 'Declined'
            ? 'Mandatory Decline Reason *'
            : 'Payout Settlement / Audit Note *'
        }
        onConfirm={handleConfirm}
        onCancel={() => setPendingAction(null)}
      />
    </div>
  );
}
