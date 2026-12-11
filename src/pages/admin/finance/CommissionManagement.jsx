import { useState } from 'react';
import { Percent, Plus, CheckCircle2 } from 'lucide-react';
import Button from '../../../components/ui/Button';
import AdminStatusBadge from '../components/AdminStatusBadge';
import { useAdmin } from '../context/AdminContext';

const INITIAL_RULE_FORM = {
  id: '',
  name: '',
  role: 'Guardian',
  applicableActivity: '',
  commissionType: 'Fixed INR',
  amountOrRate: '',
  effectiveStatus: 'Active',
};

export default function CommissionManagement() {
  const { commissionRules, saveCommissionRule, toggleCommissionRuleStatus } = useAdmin();
  const [form, setForm] = useState(INITIAL_RULE_FORM);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.applicableActivity.trim()) {
      setError('Rule name and applicable activity are required.');
      return;
    }
    const amt = Number(form.amountOrRate);
    if (!Number.isFinite(amt) || amt <= 0) {
      setError('Commission amount or percentage must be greater than zero.');
      return;
    }
    saveCommissionRule(form);
    setForm(INITIAL_RULE_FORM);
    setError('');
    setToast('Commission rule saved cleanly (historical transactions remain unchanged).');
    setTimeout(() => setToast(''), 3500);
  };

  return (
    <div className="gdn-page">
      {toast && (
        <div className="gdn-toast" role="status">
          <CheckCircle2 size={17} /> <span>{toast}</span>
        </div>
      )}

      <section className="gdn-card">
        <div className="gdn-card__header">
          <h2 className="gdn-card__title">
            <Plus size={18} /> {form.id ? `Edit Rule ${form.id}` : 'Configure Commission Rule'}
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="gdn-form-grid" noValidate>
          <div className="gdn-field">
            <label htmlFor="cmm-name">Commission Rule Name *</label>
            <input
              id="cmm-name"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              placeholder="e.g., Guardian Engagement Guidance Fee"
            />
          </div>
          <div className="gdn-field">
            <label htmlFor="cmm-role">Role *</label>
            <select
              id="cmm-role"
              value={form.role}
              onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
            >
              <option value="Guardian">Guardian</option>
              <option value="Verification Team">Verification Team</option>
            </select>
          </div>
          <div className="gdn-field">
            <label htmlFor="cmm-act">Applicable Activity *</label>
            <input
              id="cmm-act"
              value={form.applicableActivity}
              onChange={(e) => setForm((p) => ({ ...p, applicableActivity: e.target.value }))}
              placeholder="e.g., Verification Case Approved"
            />
          </div>
          <div className="gdn-field">
            <label htmlFor="cmm-type">Commission Type</label>
            <select
              id="cmm-type"
              value={form.commissionType}
              onChange={(e) => setForm((p) => ({ ...p, commissionType: e.target.value }))}
            >
              <option value="Fixed INR">Fixed INR</option>
              <option value="Percentage (%)">Percentage (%)</option>
            </select>
          </div>
          <div className="gdn-field">
            <label htmlFor="cmm-amt">Amount / Percentage *</label>
            <input
              id="cmm-amt"
              type="number"
              min="1"
              value={form.amountOrRate}
              onChange={(e) => setForm((p) => ({ ...p, amountOrRate: e.target.value }))}
              placeholder="e.g., 2500 or 10"
            />
          </div>
          <div className="gdn-field">
            <label htmlFor="cmm-status">Effective Status</label>
            <select
              id="cmm-status"
              value={form.effectiveStatus}
              onChange={(e) => setForm((p) => ({ ...p, effectiveStatus: e.target.value }))}
            >
              <option value="Active">Active</option>
              <option value="Paused">Paused</option>
            </select>
          </div>

          <div className="gdn-field gdn-field--full">
            {error && <span className="gdn-error">{error}</span>}
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <Button type="submit" variant="gold" size="sm">
                {form.id ? 'Save Rule Changes' : 'Save Commission Rule'}
              </Button>
              {form.id && (
                <Button type="button" variant="outline" size="sm" onClick={() => setForm(INITIAL_RULE_FORM)}>
                  Cancel Edit
                </Button>
              )}
            </div>
          </div>
        </form>
      </section>

      <section className="gdn-card">
        <div className="gdn-card__header">
          <h3 className="gdn-card__title"><Percent size={18} /> Configured Demo Commission Rules ({commissionRules.length})</h3>
        </div>
        <div className="gdn-table-wrap">
          <table className="gdn-table">
            <thead>
              <tr>
                <th>Rule ID</th>
                <th>Commission Name</th>
                <th>Role</th>
                <th>Applicable Activity</th>
                <th>Type</th>
                <th>Rate / Amount</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {commissionRules.map((r) => (
                <tr key={r.id}>
                  <td><strong>{r.id}</strong></td>
                  <td><strong>{r.name}</strong></td>
                  <td>{r.role}</td>
                  <td>{r.applicableActivity}</td>
                  <td>{r.commissionType}</td>
                  <td>
                    <strong>
                      {r.commissionType === 'Percentage (%)'
                        ? `${r.amountOrRate}%`
                        : `₹${Number(r.amountOrRate).toLocaleString('en-IN')}`}
                    </strong>
                  </td>
                  <td><AdminStatusBadge status={r.effectiveStatus} /></td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      <Button variant="outline" size="sm" onClick={() => setForm(r)}>Edit</Button>
                      <Button variant="ghost" size="sm" onClick={() => toggleCommissionRuleStatus(r.id)}>
                        {r.effectiveStatus === 'Active' ? 'Pause' : 'Activate'}
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
