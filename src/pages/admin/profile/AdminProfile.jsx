import { useEffect, useState } from 'react';
import { UserCog, Edit3, Save, X, CheckCircle2 } from 'lucide-react';
import Button from '../../../components/ui/Button';
import { useAdmin } from '../context/AdminContext';

export default function AdminProfile() {
  const { adminProfile, updateAdminProfile } = useAdmin();
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    fullName: adminProfile.fullName,
    email: adminProfile.email,
    phone: adminProfile.phone,
    location: adminProfile.location,
    department: adminProfile.department,
  });

  useEffect(() => {
    if (!editing) {
      setForm({
        fullName: adminProfile.fullName,
        email: adminProfile.email,
        phone: adminProfile.phone,
        location: adminProfile.location,
        department: adminProfile.department,
      });
    }
  }, [adminProfile, editing]);

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim()) return;
    updateAdminProfile(form);
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="gdn-page">
      <section className="gdn-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <img
              src={adminProfile.photo}
              alt={adminProfile.fullName}
              style={{ width: 76, height: 76, borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--color-champagne-gold)' }}
            />
            <div>
              <span className="gdn-badge gdn-badge--gold">{adminProfile.id}</span>
              <h2 style={{ fontSize: '1.45rem', marginTop: '0.2rem' }}>{adminProfile.fullName}</h2>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                {adminProfile.role} • Joined {adminProfile.joiningDate}
              </p>
            </div>
          </div>

          {!editing ? (
            <Button variant="gold" icon={Edit3} iconPosition="left" onClick={() => setEditing(true)}>
              Edit Profile
            </Button>
          ) : (
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <Button variant="outline" icon={X} iconPosition="left" onClick={() => setEditing(false)}>
                Cancel
              </Button>
              <Button variant="primary" icon={Save} iconPosition="left" onClick={handleSave}>
                Save Profile
              </Button>
            </div>
          )}
        </div>
      </section>

      {saved && (
        <div className="gdn-toast" role="status">
          <CheckCircle2 size={17} /> <span>Admin profile updated and logged in Audit Trail.</span>
        </div>
      )}

      <section className="gdn-card">
        <div className="gdn-card__header">
          <h3 className="gdn-card__title"><UserCog size={19} /> Super Admin Account Details</h3>
        </div>
        <form onSubmit={handleSave} className="gdn-form-grid">
          <div className="gdn-field">
            <label htmlFor="adm-id">Admin ID (Read-Only)</label>
            <input id="adm-id" value={adminProfile.id} disabled />
          </div>
          <div className="gdn-field">
            <label htmlFor="adm-role">Role (Read-Only)</label>
            <input id="adm-role" value={adminProfile.role} disabled />
          </div>
          <div className="gdn-field">
            <label htmlFor="adm-name">Full Name</label>
            <input id="adm-name" value={form.fullName} onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))} disabled={!editing} />
          </div>
          <div className="gdn-field">
            <label htmlFor="adm-email">Email</label>
            <input id="adm-email" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} disabled={!editing} />
          </div>
          <div className="gdn-field">
            <label htmlFor="adm-phone">Phone</label>
            <input id="adm-phone" value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} disabled={!editing} />
          </div>
          <div className="gdn-field">
            <label htmlFor="adm-joined">Joining Date</label>
            <input id="adm-joined" value={adminProfile.joiningDate} disabled />
          </div>
          <div className="gdn-field">
            <label htmlFor="adm-dept">Department</label>
            <input id="adm-dept" value={form.department} onChange={(e) => setForm((p) => ({ ...p, department: e.target.value }))} disabled={!editing} />
          </div>
          <div className="gdn-field">
            <label htmlFor="adm-loc">Location</label>
            <input id="adm-loc" value={form.location} onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))} disabled={!editing} />
          </div>
        </form>
      </section>
    </div>
  );
}
