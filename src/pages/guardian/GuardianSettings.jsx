import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User,
  Lock,
  Bell,
  Shield,
  CalendarClock,
  LogOut,
  RotateCcw,
  CheckCircle2,
} from 'lucide-react';
import Button from '../../components/ui/Button';
import ConfirmationModal from '../../components/guardian/ConfirmationModal';
import { useGuardian } from '../../context/GuardianContext';
import { useAuth } from '../../context/AuthContext';
import { validatePassword } from '../../utils/validation';

function ToggleRow({ label, description, checked, onChange }) {
  return (
    <div className="gdn-switch-row">
      <div>
        <strong style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-heading)' }}>
          {label}
        </strong>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{description}</span>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        className={`gdn-switch ${checked ? 'gdn-switch--on' : ''}`}
        onClick={() => onChange(!checked)}
      >
        <span className="gdn-switch__thumb" />
      </button>
    </div>
  );
}

export default function GuardianSettings() {
  const { profile, settings, updateSettings, resetDemoData } = useGuardian();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' });
  const [passError, setPassError] = useState('');
  const [passSaved, setPassSaved] = useState(false);
  const [confirmLogout, setConfirmLogout] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    setPassError('');
    setPassSaved(false);
    if (!passwords.current) {
      setPassError('Please enter your current password.');
      return;
    }
    const err = validatePassword(passwords.next);
    if (err) {
      setPassError(err);
      return;
    }
    if (passwords.next !== passwords.confirm) {
      setPassError('New passwords do not match.');
      return;
    }
    setPasswords({ current: '', next: '', confirm: '' });
    setPassSaved(true);
    setTimeout(() => setPassSaved(false), 3500);
  };

  return (
    <div className="gdn-page">
      {/* Account Information */}
      <section className="gdn-card">
        <div className="gdn-card__header">
          <h2 className="gdn-card__title">
            <User size={19} /> Account Information
          </h2>
          <Button to="/guardian/profile" variant="outline" size="sm">
            Edit Guardian Profile
          </Button>
        </div>
        <div className="gdn-form-grid">
          <div className="gdn-field">
            <label>Guardian Name</label>
            <input value={profile.fullName} disabled />
          </div>
          <div className="gdn-field">
            <label>Guardian ID (Read-Only)</label>
            <input value={profile.id} disabled />
          </div>
          <div className="gdn-field">
            <label>Email</label>
            <input value={profile.email} disabled />
          </div>
          <div className="gdn-field">
            <label>Assigned Role</label>
            <input value="Guardian (Internal Advisor Role)" disabled />
          </div>
        </div>
      </section>

      {/* Notification Preferences & Privacy Settings */}
      <div className="gdn-split-grid">
        <section className="gdn-card">
          <div className="gdn-card__header">
            <h2 className="gdn-card__title">
              <Bell size={19} /> Notification Preferences
            </h2>
          </div>
          <ToggleRow
            label="New Assignment Alerts"
            description="Notify immediately when a new engaged couple is assigned."
            checked={settings.notifications.newAssignments}
            onChange={(val) => updateSettings('notifications', 'newAssignments', val)}
          />
          <ToggleRow
            label="Report Due Reminders"
            description="Receive reminders before structured progress reports are due."
            checked={settings.notifications.reportReminders}
            onChange={(val) => updateSettings('notifications', 'reportReminders', val)}
          />
          <ToggleRow
            label="Verification Team Updates"
            description="Stay updated when Verification Team reviews your reports."
            checked={settings.notifications.verificationUpdates}
            onChange={(val) => updateSettings('notifications', 'verificationUpdates', val)}
          />
          <ToggleRow
            label="Commission & Wallet Alerts"
            description="Alert when demonstration commission or withdrawal updates occur."
            checked={settings.notifications.commissionAlerts}
            onChange={(val) => updateSettings('notifications', 'commissionAlerts', val)}
          />
        </section>

        <section className="gdn-card">
          <div className="gdn-card__header">
            <h2 className="gdn-card__title">
              <Shield size={19} /> Privacy &amp; Availability
            </h2>
          </div>
          <ToggleRow
            label="Share Full Name With Assigned Couples"
            description="Display your full advisor name once an assignment is accepted."
            checked={settings.privacy.showLastNameToCouples}
            onChange={(val) => updateSettings('privacy', 'showLastNameToCouples', val)}
          />
          <ToggleRow
            label="Show Concierge Contact After Acceptance"
            description="Reveal advisory line & email to couples after accepting."
            checked={settings.privacy.sharePhoneAfterAcceptance}
            onChange={(val) => updateSettings('privacy', 'sharePhoneAfterAcceptance', val)}
          />
          <ToggleRow
            label="Accepting New Couple Assignments"
            description="Toggle your availability for new GetMe Engage assignments."
            checked={settings.availability.acceptingNewAssignments}
            onChange={(val) => updateSettings('availability', 'acceptingNewAssignments', val)}
          />
          <div className="gdn-field" style={{ marginTop: '0.75rem' }}>
            <label htmlFor="gdn-pref-slot">
              <CalendarClock size={14} style={{ display: 'inline', marginRight: 5 }} />
              Preferred Counselling Hours
            </label>
            <input
              id="gdn-pref-slot"
              value={settings.availability.preferredTimeSlot}
              onChange={(e) => updateSettings('availability', 'preferredTimeSlot', e.target.value)}
            />
          </div>
        </section>
      </div>

      {/* Change Password UI */}
      <section className="gdn-card">
        <div className="gdn-card__header">
          <div>
            <h2 className="gdn-card__title">
              <Lock size={19} /> Change Password (UI Preview)
            </h2>
          </div>
        </div>
        <form onSubmit={handlePasswordSubmit} className="gdn-form-grid gdn-form-grid--3" noValidate>
          <div className="gdn-field">
            <label htmlFor="gdn-curr-pw">Current Password</label>
            <input
              id="gdn-curr-pw"
              type="password"
              value={passwords.current}
              onChange={(e) => setPasswords((p) => ({ ...p, current: e.target.value }))}
              placeholder="Current password"
            />
          </div>
          <div className="gdn-field">
            <label htmlFor="gdn-new-pw">New Password</label>
            <input
              id="gdn-new-pw"
              type="password"
              value={passwords.next}
              onChange={(e) => setPasswords((p) => ({ ...p, next: e.target.value }))}
              placeholder="8+ chars, upper, lower, number"
            />
          </div>
          <div className="gdn-field">
            <label htmlFor="gdn-conf-pw">Confirm New Password</label>
            <input
              id="gdn-conf-pw"
              type="password"
              value={passwords.confirm}
              onChange={(e) => setPasswords((p) => ({ ...p, confirm: e.target.value }))}
              placeholder="Confirm new password"
            />
          </div>
          <div className="gdn-field--full" style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <Button type="submit" variant="primary" size="sm">
              Update Password (Demo)
            </Button>
            {passError && <span className="gdn-error">{passError}</span>}
            {passSaved && (
              <span className="gdn-toast" role="status">
                <CheckCircle2 size={16} /> Password validation succeeded (demo only).
              </span>
            )}
          </div>
        </form>
      </section>

      {/* Demo Persistence Reset & Logout */}
      <section className="gdn-card">
        <div className="gdn-card__header">
          <h2 className="gdn-card__title">Session &amp; Demonstration Controls</h2>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
          <Button
            variant="outline"
            icon={RotateCcw}
            iconPosition="left"
            onClick={() => setConfirmReset(true)}
          >
            Reset Local Guardian Demo Data
          </Button>
          <Button
            variant="gold"
            icon={LogOut}
            iconPosition="left"
            onClick={() => setConfirmLogout(true)}
          >
            Logout of Guardian Portal
          </Button>
        </div>
      </section>

      <ConfirmationModal
        open={confirmReset}
        title="Reset Demonstration Data?"
        message="This will restore all Guardian assignments, couples, reports, escalations, and wallet balances to their initial demo values."
        confirmLabel="Reset Data"
        variant="danger"
        onConfirm={() => {
          resetDemoData();
          setConfirmReset(false);
        }}
        onCancel={() => setConfirmReset(false)}
      />

      <ConfirmationModal
        open={confirmLogout}
        title="Confirm Guardian Logout"
        message="Are you sure you want to log out of the Guardian Portal?"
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
