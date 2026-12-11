import { useState } from 'react';
import { Banknote, CheckCircle2 } from 'lucide-react';
import Button from '../../components/ui/Button';
import CaseStatusBadge from '../../components/guardian/CaseStatusBadge';
import ConfirmationModal from '../../components/guardian/ConfirmationModal';
import { useGuardian } from '../../context/GuardianContext';

export default function Withdrawals() {
  const { profile, walletSummary, withdrawals, requestWithdrawal } = useGuardian();

  const [form, setForm] = useState({
    amount: '',
    accountHolder: profile.fullName,
    bankName: 'HDFC Bank (Demo)',
    accountNumber: '',
    ifsc: '',
  });
  const [errors, setErrors] = useState({});
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [successId, setSuccessId] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: '' }));
  };

  const validate = () => {
    const next = {};
    const num = Number(form.amount);
    if (!form.amount || Number.isNaN(num)) {
      next.amount = 'Please enter a valid withdrawal amount.';
    } else if (num < walletSummary.minimumWithdrawal) {
      next.amount = `Minimum withdrawal amount is ₹${walletSummary.minimumWithdrawal.toLocaleString('en-IN')}.`;
    } else if (num > walletSummary.availableBalance) {
      next.amount = `Amount exceeds available demo balance (₹${walletSummary.availableBalance.toLocaleString('en-IN')}).`;
    }

    if (!form.accountHolder.trim()) next.accountHolder = 'Account holder name is required.';
    if (!form.accountNumber.trim() || !/^\d{9,18}$/.test(form.accountNumber.trim())) {
      next.accountNumber = 'Enter a valid placeholder account number (9–18 digits).';
    }
    if (!form.ifsc.trim() || !/^[A-Za-z]{4}0[A-Za-z0-9]{6}$/.test(form.ifsc.trim())) {
      next.ifsc = 'Enter a valid 11-character IFSC format (e.g., HDFC0001204).';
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
    const reqId = await requestWithdrawal(form);
    setConfirmOpen(false);
    setSuccessId(reqId);
    setForm((p) => ({ ...p, amount: '', accountNumber: '', ifsc: '' }));
  };

  return (
    <div className="gdn-page">
      <section className="gdn-card">
        <div className="gdn-card__header">
          <div>
            <h2 className="gdn-card__title">
              <Banknote size={19} /> Request Withdrawal (Demo)
            </h2>
            <p className="gdn-card__subtitle">
              Available Balance:{' '}
              <strong>₹{walletSummary.availableBalance.toLocaleString('en-IN')}</strong> • Minimum
              Withdrawal: ₹{walletSummary.minimumWithdrawal.toLocaleString('en-IN')}
            </p>
          </div>
          <span className="gdn-badge gdn-badge--gold">
            Balance: ₹{walletSummary.availableBalance.toLocaleString('en-IN')}
          </span>
        </div>

        {successId && (
          <div className="gdn-toast" role="status" style={{ marginBottom: '1rem' }}>
            <CheckCircle2 size={17} />
            <span>
              Withdrawal request <strong>{successId}</strong> submitted in local demonstration state.
            </span>
          </div>
        )}

        <form onSubmit={handleValidateSubmit} className="gdn-form-grid" noValidate>
          <div className="gdn-field">
            <label htmlFor="wdr-amount">Withdrawal Amount (INR) *</label>
            <input
              id="wdr-amount"
              name="amount"
              type="number"
              min={walletSummary.minimumWithdrawal}
              max={walletSummary.availableBalance}
              value={form.amount}
              onChange={handleChange}
              placeholder={`Min ₹${walletSummary.minimumWithdrawal}`}
            />
            {errors.amount && <span className="gdn-error">{errors.amount}</span>}
          </div>

          <div className="gdn-field">
            <label htmlFor="wdr-holder">Account Holder Name *</label>
            <input
              id="wdr-holder"
              name="accountHolder"
              type="text"
              value={form.accountHolder}
              onChange={handleChange}
              placeholder="e.g., Rahul Sharma"
            />
            {errors.accountHolder && <span className="gdn-error">{errors.accountHolder}</span>}
          </div>

          <div className="gdn-field">
            <label htmlFor="wdr-bank">Bank Name (Placeholder)</label>
            <input
              id="wdr-bank"
              name="bankName"
              type="text"
              value={form.bankName}
              onChange={handleChange}
              placeholder="e.g., HDFC Bank (Demo)"
            />
          </div>

          <div className="gdn-field">
            <label htmlFor="wdr-acc">Bank Account Number (Demo Placeholder) *</label>
            <input
              id="wdr-acc"
              name="accountNumber"
              type="text"
              value={form.accountNumber}
              onChange={handleChange}
              placeholder="Enter 9–18 demo digits (e.g. 123456789012)"
            />
            {errors.accountNumber && <span className="gdn-error">{errors.accountNumber}</span>}
          </div>

          <div className="gdn-field gdn-field--full">
            <label htmlFor="wdr-ifsc">IFSC Code (Placeholder) *</label>
            <input
              id="wdr-ifsc"
              name="ifsc"
              type="text"
              value={form.ifsc}
              onChange={handleChange}
              placeholder="e.g., HDFC0001204"
            />
            {errors.ifsc && <span className="gdn-error">{errors.ifsc}</span>}
          </div>

          <div className="gdn-field gdn-field--full">
            <Button
              type="submit"
              variant="gold"
              disabled={walletSummary.availableBalance < walletSummary.minimumWithdrawal}
            >
              Request Withdrawal
            </Button>
          </div>
        </form>
      </section>

      {/* Withdrawal History */}
      <section className="gdn-card">
        <div className="gdn-card__header">
          <h2 className="gdn-card__title">Withdrawal History ({withdrawals.length})</h2>
        </div>

        <div className="gdn-table-wrap">
          <table className="gdn-table">
            <thead>
              <tr>
                <th>Request ID</th>
                <th>Amount (Demo)</th>
                <th>Account</th>
                <th>IFSC</th>
                <th>Request Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {withdrawals.map((w) => (
                <tr key={w.id}>
                  <td>
                    <strong>{w.id}</strong>
                  </td>
                  <td>
                    <strong>₹{w.amount.toLocaleString('en-IN')}</strong>
                  </td>
                  <td>
                    {w.accountHolder} ({w.bankName} {w.accountMasked})
                  </td>
                  <td>{w.ifsc}</td>
                  <td>{w.requestDate}</td>
                  <td>
                    <CaseStatusBadge status={w.status} />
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
        message={`Submit a demonstration withdrawal request for ₹${Number(form.amount || 0).toLocaleString('en-IN')}?`}
        confirmLabel="Confirm Request"
        onConfirm={handleConfirm}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}
