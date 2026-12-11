import { useState } from 'react';
import {
  Settings,
  Shield,
  Bell,
  Lock,
  Wrench,
  RotateCcw,
  CheckCircle2,
} from 'lucide-react';
import Button from '../../../components/ui/Button';
import { useAdmin } from '../context/AdminContext';

function SettingToggle({ label, description, checked, onChange }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', padding: '0.7rem 0', borderBottom: '1px solid var(--color-border-light)' }}>
      <div>
        <strong style={{ display: 'block', fontSize: '0.9rem' }}>{label}</strong>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{description}</span>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        style={{
          width: 46,
          height: 26,
          borderRadius: 9999,
          padding: 3,
          backgroundColor: checked ? 'var(--color-champagne-gold)' : 'var(--color-border-light)',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: checked ? 'flex-end' : 'flex-start',
        }}
      >
        <span style={{ width: 20, height: 20, borderRadius: '50%', backgroundColor: '#fff' }} />
      </button>
    </div>
  );
}

export default function SystemSettings() {
  const { settings, commissionRules, updateSettingsSection, resetAllDemoState } = useAdmin();
  const [resetDone, setResetDone] = useState(false);

  return (
    <div className="gdn-page">
      {/* Platform Information & Maintenance UI */}
      <section className="gdn-split-grid">
        <div className="gdn-card">
          <div className="gdn-card__header">
            <h2 className="gdn-card__title"><Settings size={19} /> Platform Information</h2>
          </div>
          <div className="vrf-report-box" style={{ marginBottom: '0.9rem' }}>
            <div><strong>Platform Name:</strong> {settings.platform.platformName}</div>
            <div><strong>Support Email:</strong> {settings.platform.supportEmail}</div>
            <div><strong>Min Registration Age:</strong> {settings.platform.minimumRegistrationAge} years</div>
            <div><strong>Active Commission Rules:</strong> {commissionRules.filter((r) => r.effectiveStatus === 'Active').length}</div>
          </div>
          <SettingToggle
            label="Require Guardian Assignment for GetMe Engage"
            description="Assigns a marriage counsellor automatically after mutual GetMe Engage confirmation."
            checked={settings.platform.requireGuardianForEngage}
            onChange={(val) => updateSettingsSection('platform', 'requireGuardianForEngage', val)}
          />
          <SettingToggle
            label="Maintenance Mode Banner UI (Demo)"
            description="Displays a governance maintenance notice on the Super Admin dashboard."
            checked={settings.platform.maintenanceMode}
            onChange={(val) => updateSettingsSection('platform', 'maintenanceMode', val)}
          />
        </div>

        {/* Role Permissions Overview */}
        <div className="gdn-card">
          <div className="gdn-card__header">
            <h2 className="gdn-card__title"><Shield size={19} /> Role Permissions Matrix (Demo RBAC)</h2>
          </div>
          <div className="gdn-table-wrap">
            <table className="gdn-table">
              <thead>
                <tr>
                  <th>Role</th>
                  <th>Registration</th>
                  <th>Authorized Scope</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Dater</strong></td>
                  <td>Public /register (18+)</td>
                  <td>Profile, Discover, Matches, Messages, GetMe Engage</td>
                </tr>
                <tr>
                  <td><strong>Guardian</strong></td>
                  <td>Admin Approved Only</td>
                  <td>Couple Guidance, Reports, Escalations, Guardian Wallet</td>
                </tr>
                <tr>
                  <td><strong>Verification Team</strong></td>
                  <td>Admin Approved Only</td>
                  <td>Case Review, 4 Decisions, Investigations, Verification Wallet</td>
                </tr>
                <tr>
                  <td><strong>Super Admin</strong></td>
                  <td>Restricted Internal</td>
                  <td>Platform Users, Safety, Oversight, Commission Rules, Payouts, Audit</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Notifications & Security */}
      <section className="gdn-split-grid">
        <div className="gdn-card">
          <div className="gdn-card__header">
            <h3 className="gdn-card__title"><Bell size={18} /> Notification Preferences</h3>
          </div>
          <SettingToggle
            label="New User Registrations"
            description="Notify on public Dater account signups."
            checked={settings.notifications.newRegistrations}
            onChange={(v) => updateSettingsSection('notifications', 'newRegistrations', v)}
          />
          <SettingToggle
            label="Pending Guardian & Officer Applications"
            description="Alert when role approvals are pending."
            checked={settings.notifications.pendingRoleApplications}
            onChange={(v) => updateSettingsSection('notifications', 'pendingRoleApplications', v)}
          />
          <SettingToggle
            label="Safety Complaints & Withdrawal Requests"
            description="Alert immediately on new safety reports and withdrawal queue entries."
            checked={settings.notifications.withdrawalRequests}
            onChange={(v) => updateSettingsSection('notifications', 'withdrawalRequests', v)}
          />
        </div>

        <div className="gdn-card">
          <div className="gdn-card__header">
            <h3 className="gdn-card__title"><Lock size={18} /> Security &amp; Commission Controls</h3>
          </div>
          <SettingToggle
            label="Require Audit Reason on Case Overrides"
            description="Mandates documented reasons before overriding Verification decisions."
            checked={settings.security.requireAuditReasonOnOverrides}
            onChange={(v) => updateSettingsSection('security', 'requireAuditReasonOnOverrides', v)}
          />
          <SettingToggle
            label="Confirm Before Permanent Account Delete"
            description="Blocks accidental account deletions across user tables."
            checked={settings.security.enforceConfirmBeforeDelete}
            onChange={(v) => updateSettingsSection('security', 'enforceConfirmBeforeDelete', v)}
          />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginTop: '1rem' }}>
            <Button to="/admin/commissions" variant="outline" size="sm" icon={Wrench} iconPosition="left">
              Configure Commission Rules
            </Button>
            <Button
              variant="gold"
              size="sm"
              icon={RotateCcw}
              iconPosition="left"
              onClick={() => {
                resetAllDemoState();
                setResetDone(true);
                setTimeout(() => setResetDone(false), 3500);
              }}
            >
              Reset Admin &amp; Shared Demo Data
            </Button>
          </div>
          {resetDone && (
            <div className="gdn-toast" role="status" style={{ marginTop: '0.8rem' }}>
              <CheckCircle2 size={16} /> Admin &amp; shared demonstration stores reset to initial sample state.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
