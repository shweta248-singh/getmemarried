import { useEffect, useState } from 'react';
import { UserCheck, Edit3, Save, X, CheckCircle2 } from 'lucide-react';
import Button from '../../components/ui/Button';
import { useGuardian } from '../../context/GuardianContext';
import { validateEmail, validatePhone } from '../../utils/validation';

export default function GuardianProfile() {
  const { profile, updateProfile } = useGuardian();
  const [isEditing, setIsEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    ...profile,
    languagesInput: (profile.languages || []).join(', '),
    expertiseInput: (profile.expertise || []).join(', '),
  });

  useEffect(() => {
    if (!isEditing) {
      setForm({
        ...profile,
        languagesInput: (profile.languages || []).join(', '),
        expertiseInput: (profile.expertise || []).join(', '),
      });
    }
  }, [profile, isEditing]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: '' }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required.';
    const emailErr = validateEmail(form.email);
    if (emailErr) next.email = emailErr;
    const phoneErr = validatePhone(form.phone.replace(/\(Demo Line\)/i, ''));
    if (phoneErr) next.phone = phoneErr;
    if (!form.location.trim()) next.location = 'Location is required.';

    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    updateProfile({
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      location: form.location.trim(),
      professionalBackground: form.professionalBackground.trim(),
      experience: form.experience.trim(),
      availability: form.availability.trim(),
      languages: form.languagesInput.split(',').map((s) => s.trim()).filter(Boolean),
      expertise: form.expertiseInput.split(',').map((s) => s.trim()).filter(Boolean),
    });

    setIsEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3500);
  };

  const handleCancel = () => {
    setForm({
      ...profile,
      languagesInput: profile.languages.join(', '),
      expertiseInput: profile.expertise.join(', '),
    });
    setErrors({});
    setIsEditing(false);
  };

  return (
    <form className="gdn-page" onSubmit={handleSave} noValidate>
      <section className="gdn-card">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.2rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <img
              src={profile.photo}
              alt={profile.fullName}
              style={{
                width: 82,
                height: 82,
                borderRadius: '50%',
                objectFit: 'cover',
                objectPosition: 'center 20%',
                border: '2px solid var(--color-champagne-gold)',
              }}
            />
            <div>
              <span className="gdn-badge gdn-badge--gold" style={{ marginBottom: '0.3rem' }}>
                Guardian ID: {profile.id} (Read-Only)
              </span>
              <h2 style={{ fontSize: '1.45rem' }}>{profile.fullName}</h2>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                {profile.location} • {profile.experience}
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.6rem' }}>
            {!isEditing ? (
              <Button
                type="button"
                variant="gold"
                icon={Edit3}
                iconPosition="left"
                onClick={() => setIsEditing(true)}
              >
                Edit Profile
              </Button>
            ) : (
              <>
                <Button type="button" variant="outline" icon={X} iconPosition="left" onClick={handleCancel}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" icon={Save} iconPosition="left">
                  Save Changes
                </Button>
              </>
            )}
          </div>
        </div>
      </section>

      {saved && (
        <div className="gdn-toast" role="status">
          <CheckCircle2 size={17} />
          <span>Guardian profile updated in local browser persistence.</span>
        </div>
      )}

      <section className="gdn-card">
        <div className="gdn-card__header">
          <h3 className="gdn-card__title">
            <UserCheck size={19} /> Guardian Details &amp; Expertise
          </h3>
        </div>

        <div className="gdn-form-grid">
          <div className="gdn-field">
            <label htmlFor="gp-id">Guardian ID (Read-Only)</label>
            <input id="gp-id" value={profile.id} disabled />
          </div>

          <div className="gdn-field">
            <label htmlFor="gp-name">Full Name *</label>
            <input
              id="gp-name"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              disabled={!isEditing}
            />
            {errors.fullName && <span className="gdn-error">{errors.fullName}</span>}
          </div>

          <div className="gdn-field">
            <label htmlFor="gp-email">Email Address *</label>
            <input
              id="gp-email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              disabled={!isEditing}
            />
            {errors.email && <span className="gdn-error">{errors.email}</span>}
          </div>

          <div className="gdn-field">
            <label htmlFor="gp-phone">Phone Number *</label>
            <input
              id="gp-phone"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              disabled={!isEditing}
            />
            {errors.phone && <span className="gdn-error">{errors.phone}</span>}
          </div>

          <div className="gdn-field">
            <label htmlFor="gp-location">Location *</label>
            <input
              id="gp-location"
              name="location"
              value={form.location}
              onChange={handleChange}
              disabled={!isEditing}
            />
            {errors.location && <span className="gdn-error">{errors.location}</span>}
          </div>

          <div className="gdn-field">
            <label htmlFor="gp-exp">Experience</label>
            <input
              id="gp-exp"
              name="experience"
              value={form.experience}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>

          <div className="gdn-field">
            <label htmlFor="gp-langs">Languages (comma separated)</label>
            <input
              id="gp-langs"
              name="languagesInput"
              value={form.languagesInput}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>

          <div className="gdn-field">
            <label htmlFor="gp-avail">Availability Window</label>
            <input
              id="gp-avail"
              name="availability"
              value={form.availability}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>

          <div className="gdn-field gdn-field--full">
            <label htmlFor="gp-expertise">Areas of Expertise (comma separated)</label>
            <input
              id="gp-expertise"
              name="expertiseInput"
              value={form.expertiseInput}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>

          <div className="gdn-field gdn-field--full">
            <label htmlFor="gp-bg">Professional Background</label>
            <textarea
              id="gp-bg"
              name="professionalBackground"
              rows="3"
              value={form.professionalBackground}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>
        </div>
      </section>
    </form>
  );
}
