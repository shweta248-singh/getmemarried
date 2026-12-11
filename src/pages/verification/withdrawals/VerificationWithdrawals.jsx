import { useState } from 'react';
import { Banknote, CheckCircle2, Info } from 'lucide-react';
import Button from '../../../components/ui/Button';
import ConfirmationModal from '../../../components/guardian/ConfirmationModal';
import VerificationStatusBadge from '../components/VerificationStatusBadge';
import { useVerification } from '../context/VerificationContext';

export default function VerificationWithdrawals() {
  const {
    officerProfile,
    walletSummary,
    withdrawals,
    requestWithdrawal,
  } = useVerification();

  const [form, setForm] = useState({
    amount: '',
    method: 'Bank Transfer (NEFT/IMPS Demo)',
    accountHolder: officerProfile.fullName,
    accountNumber: '',
    ifsc: '',
    upiId: '',
  });
  const [errors, setErrors] = useState({});
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [successId, setSuccessId] = useState('');

  const isUpi = form.method === 'UPI Transfer (Demo)';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const next = {};
    const num = Number(form.amount);
    if (!form.amount || Number.isNaN(num) || num <= 0) {
      next.amount = 'Withdrawal amount must be greater than zero.';
    } else if (num > walletSummary.availableBalance) {
      next.amount = `Amount cannot exceed available balance (₹${walletSummary.availableBalance.toLocaleString('en-IN')}).`;
    }

    if (!form.accountHolder.trim()) {
      next.accountHolder = 'Beneficiary name is required.';
    }

    if (isUpi) {
      if (!form.upiId.trim() || !/^[\w.-]+@[\w.-]+$/.test(form.upiId.trim())) {
        next.upiId = 'Enter a valid demo UPI ID (e.g., priya.desk@okaxis).';
      }
    } else {
      if (!form.accountNumber.trim() || !/^\d{9,18}$/.test(form.accountNumber.trim())) {
        next.accountNumber = 'Enter a valid account number (9–18 digits).';
      }
      if (!form.ifsc.trim() || !/^[A-Za-z]{4}0[A-Za-z0-9]{6}$/.test(form.ifsc.trim())) {
        next.ifsc = 'Enter a valid 11-character IFSC code (e.g., ICIC0000412).';
      }
    }

    return next;
  };

  const handleValidateSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setConfirmOpen(true);
  };

  const handleConfirm = async () => {
    const res = await requestWithdrawal(form);
    setConfirmOpen(false);
    if (res?.ok) {
      setSuccessId(res.id);
      setForm((prev) => ({
        ...prev,
        amount: '',
        accountNumber: '',
        ifsc: '',
        upiId: '',
      }));
    } else {
      setErrors({ amount: res.error });
    }
  };

  return (
    <div className="gdn-page">
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontSize: '0.82rem',
          color: 'var(--text-secondary)',
        }}
      >
        <Info size={15} style={{ color: 'var(--color-champagne-gold)' }} />
        <span>
          <strong>Workflow:</strong> Wallet → Withdraw → Confirm → <strong>Pending Admin Review</strong>{' '}
          → Admin Approval (Phase 5) → Paid. No live bank payout runs in demo mode.
        </span>
      </div>

      <section className="gdn-card">
        <div className="gdn-card__header">
          <div>
            <h2 className="gdn-card__title">
              <Banknote size={19} /> Request Withdrawal
            </h2>
            <p className="gdn-card__subtitle">
              Available Wallet Balance:{' '}
              <strong>₹{walletSummary.availableBalance.toLocaleString('en-IN')}</strong>
            </p>
          </div>
          <span className="gdn-badge gdn-badge--gold">
            Balance: ₹{walletSummary.availableBalance.toLocaleString('en-IN')}
          </span>
        </div>

        {successId && (
          <div className="gdn-toast" role="status" style={{ marginBottom: '1rem' }}>
            <CheckCircle2 size={18} />
            <span>
              Withdrawal request <strong>{successId}</strong> submitted with{' '}
              <strong>Pending Admin Review</strong> status (queued for Phase 5 Super Admin payout
              review).
            </span>
          </div>
        )}

        <form onSubmit={handleValidateSubmit} className="gdn-form-grid" noValidate>
          <div className="gdn-field">
            <label htmlFor="vwd-amount">Withdrawal Amount (INR) *</label>
            <input
              id="vwd-amount"
              name="amount"
              type="number"
              min="1"
              step="1"
              value={form.amount}
              onChange={handleChange}
              placeholder={`Up to ₹${walletSummary.availableBalance.toLocaleString('en-IN')}`}
            />
            {errors.amount && <span className="gdn-error">{errors.amount}</span>}
          </div>

          <div className="gdn-field">
            <label htmlFor="vwd-method">Demo Payment Method *</label>
            <select
              id="vwd-method"
              name="method"
              value={form.method}
              onChange={handleChange}
            >
              <option value="Bank Transfer (NEFT/IMPS Demo)">Bank Transfer (NEFT/IMPS Demo)</option>
              <option value="UPI Transfer (Demo)">UPI Transfer (Demo)</option>
            </select>
          </div>

          <div className="gdn-field">
            <label htmlFor="vwd-holder">Beneficiary Name *</label>
            <input
              id="vwd-holder"
              name="accountHolder"
              value={form.accountHolder}
              onChange={handleChange}
            />
            {errors.accountHolder && <span className="gdn-error">{errors.accountHolder}</span>}
          </div>

          {isUpi ? (
            <div className="gdn-field">
              <label htmlFor="vwd-upi">UPI ID (Demo) *</label>
              <input
                id="vwd-upi"
                name="upiId"
                value={form.upiId}
                onChange={handleChange}
                placeholder="e.g., priya.kulkarni@okicici"
              />
              {errors.upiId && <span className="gdn-error">{errors.upiId}</span>}
            </div>
          ) : (
            <>
              <div className="gdn-field">
                <label htmlFor="vwd-acc">Bank Account Number (Demo) *</label>
                <input
                  id="vwd-acc"
                  name="accountNumber"
                  value={form.accountNumber}
                  onChange={handleChange}
                  placeholder="9–18 digits"
                />
                {errors.accountNumber && <span className="gdn-error">{errors.accountNumber}</span>}
              </div>

              <div className="gdn-field">
                <label htmlFor="vwd-ifsc">IFSC Code *</label>
                <input
                  id="vwd-ifsc"
                  name="ifsc"
                  value={form.ifsc}
                  onChange={handleChange}
                  placeholder="e.g., ICIC0000412"
                />
                {errors.ifsc && <span className="gdn-error">{errors.ifsc}</span>}
              </div>
            </>
          )}

          <div className="gdn-field gdn-field--full">
            <Button
              type="submit"
              variant="gold"
              disabled={walletSummary.availableBalance <= 0}
            >
              Submit Withdrawal Request
            </Button>
          </div>
        </form>
      </section>

      <section className="gdn-card">
        <div className="gdn-card__header">
          <h3 className="gdn-card__title">Withdrawal Request History ({withdrawals.length})</h3>
        </div>
        <div className="gdn-table-wrap">
          <table className="gdn-table">
            <thead>
              <tr>
                <th>Request ID</th>
                <th>Method</th>
                <th>Payment Details</th>
                <th>Amount</th>
                <th>Requested Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {withdrawals.map((w) => (
                <tr key={w.id}>
                  <td>
                    <strong>{w.id}</strong>
                  </td>
                  <td>{w.method}</td>
                  <td>
                    {w.accountHolder} • {w.destinationDetail}
                  </td>
                  <td>
                    <strong>₹{Number(w.amount).toLocaleString('en-IN')}</strong>
                  </td>
                  <td>{w.requestDate}</td>
                  <td>
                    <VerificationStatusBadge status={w.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <ConfirmationModal
        open={confirmOpen}
        title="Confirm Withdrawal Request"
        message={`Submit ₹${Number(form.amount || 0).toLocaleString('en-IN')} via ${form.method} for Super Admin review?`}
        confirmLabel="Confirm & Submit"
        variant="gold"
        onConfirm={handleConfirm}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}
