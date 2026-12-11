import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User,
  Lock,
  Bell,
  Shield,
  Ban,
  LogOut,
  CheckCircle2,
  Eye,
  EyeOff,
  RotateCcw,
} from 'lucide-react';
import Button from '../../components/ui/Button';
import ConfirmDialog from '../../components/dater/ConfirmDialog';
import { useDater } from '../../context/DaterContext';
import { useAuth } from '../../context/AuthContext';
import { validatePassword } from '../../utils/validation';

function ToggleRow({ label, description, checked, onChange }) {
  return (
    <div className="dater-switch-row">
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
        className={`dater-switch ${checked ? 'dater-switch--on' : ''}`}
        onClick={() => onChange(!checked)}
      >
        <span className="dater-switch__thumb" />
      </button>
    </div>
  );
}

export default function Settings() {
  const {
    profile,
    settings,
    blockedUsers,
    reportedUsers,
    updateSettings,
    updatePassword,
    unblockCandidate,
    refreshAllDaterData,
  } = useDater();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const [passwords, setPasswords] = useState({
    current: '',
    next: '',
    confirm: '',
  });
  const [showPass, setShowPass] = useState(false);
  const [passLoading, setPassLoading] = useState(false);
  const [passError, setPassError] = useState('');
  const [passSaved, setPassSaved] = useState(false);
  const [unblockTarget, setUnblockTarget] = useState(null);
  const [confirmLogout, setConfirmLogout] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);

  const handlePasswordSubmit = async (e) => {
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

    setPassLoading(true);
    try {
      await updatePassword({
        currentPassword: passwords.current,
        newPassword: passwords.next,
        confirmPassword: passwords.confirm,
      });
      setPasswords({ current: '', next: '', confirm: '' });
      setPassSaved(true);
      setTimeout(() => setPassSaved(false), 3500);
    } catch (err) {
      setPassError(err?.message || 'Unable to update password.');
    } finally {
      setPassLoading(false);
    }
  };

  return (
    <div className="dater-page">
      {/* Personal Account */}
      <section className="dater-card">
        <div className="dater-card__header">
          <h2 className="dater-card__title">
            <User size={19} /> Personal Account
          </h2>
          <Button to="/dater/profile" variant="outline" size="sm">
            Manage Profile
          </Button>
        </div>
        <div className="dater-form-grid">
          <div className="dater-field">
            <label>Member Name</label>
            <input value={`${profile.firstName} ${profile.lastName}`} disabled />
          </div>
          <div className="dater-field">
            <label>Registered Email</label>
            <input value={profile.email} disabled />
          </div>
          <div className="dater-field">
            <label>Phone Number</label>
            <input value={profile.phone} disabled />
          </div>
          <div className="dater-field">
            <label>Account Role</label>
            <input value="Dater (Public Member)" disabled />
          </div>
        </div>
      </section>

      {/* Privacy & Notification Preferences */}
      <div className="dater-overview-grid">
        <section className="dater-card">
          <div className="dater-card__header">
            <h2 className="dater-card__title">
              <Shield size={19} /> Privacy Settings
            </h2>
          </div>
          <ToggleRow
            label="Show Last Name to Mutual Matches Only"
            description="Keep your surname hidden during general Discover browsing."
            checked={settings.privacy.showLastNameToMatchesOnly}
            onChange={(val) => updateSettings('privacy', 'showLastNameToMatchesOnly', val)}
          />
          <ToggleRow
            label="Hide Profile From General Search"
            description="Pause discovery visibility while focusing on existing matches."
            checked={settings.privacy.hideProfileFromSearch}
            onChange={(val) => updateSettings('privacy', 'hideProfileFromSearch', val)}
          />
          <ToggleRow
            label="Share Milestone Progress With Assigned Guardian"
            description="Allow your Guardian to review GetMe Engage readiness progress."
            checked={settings.privacy.allowGuardianProgressShare}
            onChange={(val) => updateSettings('privacy', 'allowGuardianProgressShare', val)}
          />
          <ToggleRow
            label="Read Receipts in Messages"
            description="Show read/unread indicators to matched partners."
            checked={settings.privacy.readReceipts}
            onChange={(val) => updateSettings('privacy', 'readReceipts', val)}
          />
        </section>

        <section className="dater-card">
          <div className="dater-card__header">
            <h2 className="dater-card__title">
              <Bell size={19} /> Notification Preferences
            </h2>
          </div>
          <ToggleRow
            label="New Likes Alerts"
            description="Notify when someone expresses interest in your profile."
            checked={settings.notifications.likes}
            onChange={(val) => updateSettings('notifications', 'likes', val)}
          />
          <ToggleRow
            label="Match & Message Alerts"
            description="Notify on mutual matches and incoming messages."
            checked={settings.notifications.matches}
            onChange={(val) => updateSettings('notifications', 'matches', val)}
          />
          <ToggleRow
            label="GetMe Engage & Guardian Updates"
            description="Milestone updates for engagement requests and Guardian check-ins."
            checked={settings.notifications.engagement}
            onChange={(val) => updateSettings('notifications', 'engagement', val)}
          />
          <ToggleRow
            label="Weekly Email Digest"
            description="Receive curated weekly match & milestone summaries via email."
            checked={settings.notifications.emailDigest}
            onChange={(val) => updateSettings('notifications', 'emailDigest', val)}
          />
        </section>
      </div>

      {/* Password & Security */}
      <section className="dater-card">
        <div className="dater-card__header">
          <div>
            <h2 className="dater-card__title">
              <Lock size={19} /> Password &amp; Security
            </h2>
            <p className="dater-card__subtitle">
              Update your account password securely; older active sessions are automatically rotated.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowPass((prev) => !prev)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontSize: '0.82rem',
              color: 'var(--text-accent-gold)',
            }}
          >
            {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
            <span>{showPass ? 'Hide' : 'Show'} Passwords</span>
          </button>
        </div>

        <form onSubmit={handlePasswordSubmit} className="dater-form-grid dater-form-grid--3" noValidate>
          <div className="dater-field">
            <label htmlFor="set-curr-pass">Current Password</label>
            <input
              id="set-curr-pass"
              type={showPass ? 'text' : 'password'}
              value={passwords.current}
              onChange={(e) => setPasswords((p) => ({ ...p, current: e.target.value }))}
              placeholder="Enter current password"
            />
          </div>
          <div className="dater-field">
            <label htmlFor="set-new-pass">New Password</label>
            <input
              id="set-new-pass"
              type={showPass ? 'text' : 'password'}
              value={passwords.next}
              onChange={(e) => setPasswords((p) => ({ ...p, next: e.target.value }))}
              placeholder="8+ chars, upper, lower, number"
            />
          </div>
          <div className="dater-field">
            <label htmlFor="set-conf-pass">Confirm New Password</label>
            <input
              id="set-conf-pass"
              type={showPass ? 'text' : 'password'}
              value={passwords.confirm}
              onChange={(e) => setPasswords((p) => ({ ...p, confirm: e.target.value }))}
              placeholder="Confirm new password"
            />
          </div>

          <div className="dater-field--full" style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <Button type="submit" variant="primary" size="sm" loading={passLoading}>
              {passLoading ? 'Updating...' : 'Update Password'}
            </Button>
            {passError && <span className="dater-error">{passError}</span>}
            {passSaved && (
              <span className="dater-toast" role="status">
                <CheckCircle2 size={16} /> Password updated successfully.
              </span>
            )}
          </div>
        </form>
      </section>

      {/* Blocked Users & Logout */}
      <div className="dater-overview-grid">
        <section className="dater-card">
          <div className="dater-card__header">
            <h2 className="dater-card__title">
              <Ban size={19} /> Blocked Users ({blockedUsers.length})
            </h2>
          </div>

          {blockedUsers.length === 0 ? (
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              You have not blocked any members. Users blocked in Messages appear here.
            </p>
          ) : (
            <div className="dater-activity-list">
              {blockedUsers.map((b) => (
                <div key={b.id} className="dater-activity-item">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <img
                      src={b.photo}
                      alt={b.name}
                      style={{ width: 42, height: 42, borderRadius: '50%', objectFit: 'cover' }}
                    />
                    <div>
                      <h4>{b.name}</h4>
                      <p>Blocked on {b.blockedAt}</p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setUnblockTarget(b)}
                  >
                    Unblock
                  </Button>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="dater-card">
          <div className="dater-card__header">
            <h2 className="dater-card__title">
              <LogOut size={19} /> Session &amp; Logout
            </h2>
          </div>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            Your Dater profile, photos, preferences, matches, chat threads, and safety preferences are
            securely synced with GetMeMarried servers.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
            <Button
              variant="gold"
              icon={LogOut}
              iconPosition="left"
              onClick={() => setConfirmLogout(true)}
            >
              Logout of Dater Dashboard
            </Button>
            <Button
              variant="outline"
              icon={RotateCcw}
              iconPosition="left"
              onClick={async () => {
                await refreshAllDaterData();
                setResetSuccess(true);
                setTimeout(() => setResetSuccess(false), 3500);
              }}
            >
              Sync Account Data
            </Button>
          </div>
          {resetSuccess && (
            <div className="dater-toast" role="status" style={{ marginTop: '0.75rem' }}>
              <CheckCircle2 size={16} /> Account data refreshed from server.
            </div>
          )}

          {reportedUsers.length > 0 && (
            <div style={{ marginTop: '1.1rem' }}>
              <strong style={{ display: 'block', fontSize: '0.84rem', marginBottom: '0.45rem' }}>
                My Safety Reports ({reportedUsers.length})
              </strong>
              <div className="dater-activity-list">
                {reportedUsers.map((r) => (
                  <div key={r.id} className="dater-activity-item">
                    <div>
                      <h4>{r.reportedUserName || 'Member'} — {r.reason}</h4>
                      <p>{r.category} • Submitted {r.submittedAt}</p>
                    </div>
                    <span className="dater-badge dater-badge--gold">{r.status}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>

      <ConfirmDialog
        open={Boolean(unblockTarget)}
        title="Unblock Member?"
        message={`Allow ${unblockTarget?.name} to reappear in your Discover and Messages lists?`}
        confirmLabel="Unblock"
        onConfirm={() => {
          if (unblockTarget) unblockCandidate(unblockTarget.id);
          setUnblockTarget(null);
        }}
        onCancel={() => setUnblockTarget(null)}
      />

      <ConfirmDialog
        open={confirmLogout}
        title="Confirm Logout"
        message="Are you sure you want to log out of the Dater Dashboard preview?"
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
