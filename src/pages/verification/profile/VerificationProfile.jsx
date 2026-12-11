import { useEffect, useState } from 'react';
import { UserCheck, Edit3, Save, X, CheckCircle2 } from 'lucide-react';
import Button from '../../../components/ui/Button';
import { useVerification } from '../context/VerificationContext';

export default function VerificationProfile() {
  const { officerProfile, updateOfficerProfile } = useVerification();
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  const [form, setForm] = useState({
    fullName: officerProfile.fullName,
    email: officerProfile.email,
    phone: officerProfile.phone,
    location: officerProfile.location,
    department: officerProfile.department,
  });

  useEffect(() => {
    if (!editing) {
      setForm({
        fullName: officerProfile.fullName,
        email: officerProfile.email,
        phone: officerProfile.phone,
        location: officerProfile.location,
        department: officerProfile.department,
      });
    }
  }, [officerProfile, editing]);

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim()) return;
    updateOfficerProfile({
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      location: form.location.trim(),
      department: form.department.trim(),
    });
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="gdn-page">
      <section className="gdn-card">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <img
              src={officerProfile.photo}
              alt={officerProfile.fullName}
              style={{
                width: 78,
                height: 78,
                borderRadius: '50%',
                objectFit: 'cover',
                border: '2px solid var(--color-champagne-gold)',
              }}
            />
            <div>
              <span className="gdn-badge gdn-badge--gold">{officerProfile.id}</span>
              <h2 style={{ fontSize: '1.45rem', marginTop: '0.25rem' }}>{officerProfile.fullName}</h2>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                {officerProfile.role} • Joined {officerProfile.joiningDate}
              </p>
            </div>
          </div>

          {!editing ? (
            <Button
              variant="gold"
              icon={Edit3}
              iconPosition="left"
              onClick={() => setEditing(true)}
            >
              Edit Profile
            </Button>
          ) : (
            <div style={{ display: 'flex', gap: '0.55rem' }}>
              <Button
                variant="outline"
                icon={X}
                iconPosition="left"
                onClick={() => {
                  setForm({
                    fullName: officerProfile.fullName,
                    email: officerProfile.email,
                    phone: officerProfile.phone,
                    location: officerProfile.location,
                    department: officerProfile.department,
                  });
                  setEditing(false);
                }}
              >
                Cancel
              </Button>
              <Button variant="primary" icon={Save} iconPosition="left" onClick={handleSave}>
                Save Changes
              </Button>
            </div>
          )}
        </div>
      </section>

      {saved && (
        <div className="gdn-toast" role="status">
          <CheckCircle2 size={18} />
          <span>Officer profile details saved locally in demonstration state.</span>
        </div>
      )}

      <section className="gdn-card">
        <div className="gdn-card__header">
          <h3 className="gdn-card__title">
            <UserCheck size={19} /> Officer Details &amp; Credentials
          </h3>
        </div>

        <form onSubmit={handleSave} className="gdn-form-grid">
          <div className="gdn-field">
            <label htmlFor="vrf-prof-id">Officer ID (Read-Only)</label>
            <input id="vrf-prof-id" value={officerProfile.id} disabled />
          </div>

          <div className="gdn-field">
            <label htmlFor="vrf-prof-role">Role (Read-Only)</label>
            <input id="vrf-prof-role" value={officerProfile.role} disabled />
          </div>

          <div className="gdn-field">
            <label htmlFor="vrf-prof-name">Officer Name</label>
            <input
              id="vrf-prof-name"
              value={form.fullName}
              onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
              disabled={!editing}
            />
          </div>

          <div className="gdn-field">
            <label htmlFor="vrf-prof-email">Official Email</label>
            <input
              id="vrf-prof-email"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              disabled={!editing}
            />
          </div>

          <div className="gdn-field">
            <label htmlFor="vrf-prof-phone">Desk Phone</label>
            <input
              id="vrf-prof-phone"
              value={form.phone}
              onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
              disabled={!editing}
            />
          </div>

          <div className="gdn-field">
            <label htmlFor="vrf-prof-join">Joining Date</label>
            <input id="vrf-prof-join" value={officerProfile.joiningDate} disabled />
          </div>

          <div className="gdn-field">
            <label htmlFor="vrf-prof-dept">Department</label>
            <input
              id="vrf-prof-dept"
              value={form.department}
              onChange={(e) => setForm((p) => ({ ...p, department: e.target.value }))}
              disabled={!editing}
            />
          </div>

          <div className="gdn-field">
            <label htmlFor="vrf-prof-loc">Location</label>
            <input
              id="vrf-prof-loc"
              value={form.location}
              onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
              disabled={!editing}
            />
          </div>
        </form>
      </section>
    </div>
  );
}
