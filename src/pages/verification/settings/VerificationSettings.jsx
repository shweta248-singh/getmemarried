import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Lock, Sliders, LogOut, RotateCcw, CheckCircle2 } from 'lucide-react';
import Button from '../../../components/ui/Button';
import ConfirmationModal from '../../../components/guardian/ConfirmationModal';
import { useVerification } from '../context/VerificationContext';
import { useAuth } from '../../../context/AuthContext';
import { validatePassword } from '../../../utils/validation';

function ToggleRow({ label, description, checked, onChange }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        padding: '0.75rem 0',
        borderBottom: '1px solid var(--color-border-light)',
      }}
    >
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
          transition: 'background-color 200ms ease',
        }}
      >
        <span
          style={{
            width: 20,
            height: 20,
            borderRadius: '50%',
            backgroundColor: '#fff',
          }}
        />
      </button>
    </div>
  );
}

export default function VerificationSettings() {
  const { settings, updateSettings, resetVerificationDemoData } = useVerification();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' });
  const [passError, setPassError] = useState('');
  const [passSaved, setPassSaved] = useState(false);
  const [confirmLogout, setConfirmLogout] = useState(false);
  const [resetNotice, setResetNotice] = useState(false);

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    setPassError('');
    setPassSaved(false);
    if (!passwords.current) {
      setPassError('Please enter your current password.');
      return;
    }
    const strengthErr = validatePassword(passwords.next);
    if (strengthErr) {
      setPassError(strengthErr);
      return;
    }
    if (passwords.next !== passwords.confirm) {
      setPassError('New passwords do not match.');
      return;
    }
    setPasswords({ current: '', next: '', confirm: '' });
    setPassSaved(true);
    setTimeout(() => setPassSaved(false), 3000);
  };

  return (
    <div className="gdn-page">
      <div className="gdn-split-grid">
        <section className="gdn-card">
          <div className="gdn-card__header">
            <h2 className="gdn-card__title">
              <Bell size={19} /> Notification Preferences
            </h2>
          </div>
          <ToggleRow
            label="New Guardian Reports"
            description="Notify immediately when a Guardian submits a progress report."
            checked={settings.notifications.newGuardianReports}
            onChange={(val) => updateSettings('notifications', 'newGuardianReports', val)}
          />
          <ToggleRow
            label="Flagged & Escalated Alerts"
            description="Highlight safeguarding or escalation alerts at top priority."
            checked={settings.notifications.flaggedEscalations}
            onChange={(val) => updateSettings('notifications', 'flaggedEscalations', val)}
          />
          <ToggleRow
            label="More Information Responses"
            description="Notify when a Guardian submits follow-up details."
            checked={settings.notifications.moreInfoResponses}
            onChange={(val) => updateSettings('notifications', 'moreInfoResponses', val)}
          />
          <ToggleRow
            label="Commission & Wallet Credits"
            description="Log alerts when approved cases trigger demonstration fees."
            checked={settings.notifications.walletCredits}
            onChange={(val) => updateSettings('notifications', 'walletCredits', val)}
          />
        </section>

        <section className="gdn-card">
          <div className="gdn-card__header">
            <h2 className="gdn-card__title">
              <Sliders size={19} /> Desk &amp; Account Preferences
            </h2>
          </div>
          <ToggleRow
            label="Highlight High Priority Cases"
            description="Surface flagged or concern-present reports with elevated priority."
            checked={settings.preferences.autoHighlightHighPriority}
            onChange={(val) => updateSettings('preferences', 'autoHighlightHighPriority', val)}
          />
          <ToggleRow
            label="Require Decision Confirmation Note"
            description="Enforce written officer notes on every Approve, Decline, Info, and Flag decision."
            checked={settings.preferences.requireTwoStepNoteConfirm}
            onChange={(val) => updateSettings('preferences', 'requireTwoStepNoteConfirm', val)}
          />
          <ToggleRow
            label="Compact Table Density"
            description="Prefer denser spacing on Verification case and report queues."
            checked={settings.preferences.compactTableDensity}
            onChange={(val) => updateSettings('preferences', 'compactTableDensity', val)}
          />
        </section>
      </div>

      {/* Password UI */}
      <section className="gdn-card">
        <div className="gdn-card__header">
          <h2 className="gdn-card__title">
            <Lock size={19} /> Security &amp; Password (Frontend Demo)
          </h2>
        </div>
        <form onSubmit={handlePasswordSubmit} className="gdn-form-grid">
          <div className="gdn-field">
            <label htmlFor="vrf-cur-pass">Current Password</label>
            <input
              id="vrf-cur-pass"
              type="password"
              value={passwords.current}
              onChange={(e) => setPasswords((p) => ({ ...p, current: e.target.value }))}
            />
          </div>
          <div className="gdn-field">
            <label htmlFor="vrf-new-pass">New Password</label>
            <input
              id="vrf-new-pass"
              type="password"
              value={passwords.next}
              onChange={(e) => setPasswords((p) => ({ ...p, next: e.target.value }))}
            />
          </div>
          <div className="gdn-field">
            <label htmlFor="vrf-cfm-pass">Confirm New Password</label>
            <input
              id="vrf-cfm-pass"
              type="password"
              value={passwords.confirm}
              onChange={(e) => setPasswords((p) => ({ ...p, confirm: e.target.value }))}
            />
          </div>
          <div className="gdn-field gdn-field--full">
            {passError && <span className="gdn-error">{passError}</span>}
            {passSaved && (
              <div className="gdn-toast" role="status">
                <CheckCircle2 size={16} />
                <span>Password complexity check passed (no real credential server connected).</span>
              </div>
            )}
            <div>
              <Button type="submit" variant="primary" size="sm">
                Update Password (Demo)
              </Button>
            </div>
          </div>
        </form>
      </section>

      {/* Session & Reset */}
      <section className="gdn-card">
        <div className="gdn-card__header">
          <h2 className="gdn-card__title">
            <LogOut size={19} /> Session &amp; Demonstration Reset
          </h2>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
          <Button
            variant="gold"
            icon={LogOut}
            iconPosition="left"
            onClick={() => setConfirmLogout(true)}
          >
            Logout of Verification Portal
          </Button>
          <Button
            variant="outline"
            icon={RotateCcw}
            iconPosition="left"
            onClick={() => {
              resetVerificationDemoData();
              setResetNotice(true);
              setTimeout(() => setResetNotice(false), 3000);
            }}
          >
            Reset Verification &amp; Shared Demo State
          </Button>
        </div>
        {resetNotice && (
          <div className="gdn-toast" role="status" style={{ marginTop: '0.85rem' }}>
            <CheckCircle2 size={16} /> Verification and shared workflow demonstration state restored.
          </div>
        )}
      </section>

      <ConfirmationModal
        open={confirmLogout}
        title="Confirm Logout"
        message="End your Verification Team demonstration session and return to the Login screen?"
        confirmLabel="Logout"
        variant="danger"
        onConfirm={() => {
          setConfirmLogout(false);
          logout();
          navigate('/login');
        }}
        onCancel={() => setConfirmLogout(false)}
      />
    </div>
  );
}
