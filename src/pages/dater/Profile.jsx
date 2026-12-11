import { useEffect, useMemo, useState } from 'react';
import {
  User,
  Globe2,
  Briefcase,
  Sparkles,
  Edit3,
  Save,
  X,
  CheckCircle2,
} from 'lucide-react';
import Button from '../../components/ui/Button';
import { useDater } from '../../context/DaterContext';
import { calculateAgeFromDob, getMaxDobForAdult } from '../../utils/validation';

export default function Profile() {
  const { profile, primaryPhoto, profileCompletion, updateProfile } = useDater();

  const [isEditing, setIsEditing] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    ...profile,
    lifestyle: {
      diet: profile.lifestyle?.diet || 'Flexible',
      smoking: profile.lifestyle?.smoking || 'Non-Smoker',
      drinking: profile.lifestyle?.drinking || 'No / Social',
      familyValues: profile.lifestyle?.familyValues || 'Balanced Modern & Traditional',
    },
    languagesInput: (profile.languages || []).join(', '),
    interestsInput: (profile.interests || []).join(', '),
  });

  useEffect(() => {
    if (!isEditing) {
      setForm({
        ...profile,
        lifestyle: {
          diet: profile.lifestyle?.diet || 'Flexible',
          smoking: profile.lifestyle?.smoking || 'Non-Smoker',
          drinking: profile.lifestyle?.drinking || 'No / Social',
          familyValues: profile.lifestyle?.familyValues || 'Balanced Modern & Traditional',
        },
        languagesInput: (profile.languages || []).join(', '),
        interestsInput: (profile.interests || []).join(', '),
      });
    }
  }, [profile, isEditing]);

  const calculatedAge = useMemo(() => calculateAgeFromDob(form.dob), [form.dob]);
  const maxDob = useMemo(() => getMaxDobForAdult(18), []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const next = {};
    if (!form.firstName.trim()) next.firstName = 'First name is required.';
    if (!form.lastName.trim()) next.lastName = 'Last name is required.';
    if (!form.dob) {
      next.dob = 'Date of birth is required.';
    } else if (calculatedAge === null || calculatedAge < 18) {
      next.dob = 'Members must be at least 18 years old.';
    }
    if (!form.country.trim()) next.country = 'Country is required.';
    if (!form.city.trim()) next.city = 'City is required.';
    if (!form.religion.trim()) next.religion = 'Religion is required.';
    if (!form.education.trim()) next.education = 'Education is required.';
    if (!form.occupation.trim()) next.occupation = 'Occupation is required.';
    if (!form.aboutMe.trim() || form.aboutMe.trim().length < 25) {
      next.aboutMe = 'Please write at least 25 characters in About Me.';
    }
    return next;
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const languages = form.languagesInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const interests = form.interestsInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    try {
      await updateProfile({
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        dob: form.dob,
        gender: form.gender,
        country: form.country.trim(),
        state: form.state.trim(),
        city: form.city.trim(),
        religion: form.religion.trim(),
        denomination: form.denomination.trim(),
        ethnicity: form.ethnicity.trim(),
        education: form.education.trim(),
        occupation: form.occupation.trim(),
        height: form.height.trim(),
        maritalStatus: form.maritalStatus,
        childrenCount: form.childrenCount,
        marriageIntention: form.marriageIntention,
        lifestyle: form.lifestyle,
        aboutMe: form.aboutMe.trim(),
        languages,
        interests,
      });

      setIsEditing(false);
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 3500);
    } catch (err) {
      setErrors({ aboutMe: err?.message || 'Unable to save profile changes right now.' });
    }
  };

  const handleCancel = () => {
    setForm({
      ...profile,
      languagesInput: (profile.languages || []).join(', '),
      interestsInput: (profile.interests || []).join(', '),
    });
    setErrors({});
    setIsEditing(false);
  };

  return (
    <form className="dater-page" onSubmit={handleSave} noValidate>
      {/* Profile Summary & Completion Header */}
      <div className="dater-card">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.25rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <img
              src={primaryPhoto}
              alt={`${profile.firstName} ${profile.lastName}`}
              className="dater-completion-avatar"
            />
            <div>
              <h2 style={{ fontSize: '1.45rem' }}>
                {form.firstName} {form.lastName}
              </h2>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                {calculatedAge ? `${calculatedAge} yrs` : ''} • {form.city}, {form.state},{' '}
                {form.country}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginTop: '0.45rem' }}>
                <div className="dater-progress-bar" style={{ width: 170 }}>
                  <div
                    className="dater-progress-bar__fill"
                    style={{ width: `${profileCompletion}%` }}
                  />
                </div>
                <span className="dater-badge dater-badge--gold">{profileCompletion}% Complete</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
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
      </div>

      {savedNotice && (
        <div className="dater-toast" role="status">
          <CheckCircle2 size={18} />
          <span>Profile changes saved to your GetMeMarried account.</span>
        </div>
      )}

      {/* Personal Information */}
      <section className="dater-card">
        <div className="dater-card__header">
          <h3 className="dater-card__title">
            <User size={19} /> Personal Information
          </h3>
        </div>
        <div className="dater-form-grid">
          <div className="dater-field">
            <label htmlFor="prof-firstName">First Name *</label>
            <input
              id="prof-firstName"
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              disabled={!isEditing}
            />
            {errors.firstName && <span className="dater-error">{errors.firstName}</span>}
          </div>

          <div className="dater-field">
            <label htmlFor="prof-lastName">Last Name *</label>
            <input
              id="prof-lastName"
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              disabled={!isEditing}
            />
            {errors.lastName && <span className="dater-error">{errors.lastName}</span>}
          </div>

          <div className="dater-field">
            <label htmlFor="prof-dob">Date of Birth *</label>
            <input
              id="prof-dob"
              name="dob"
              type="date"
              max={maxDob}
              value={form.dob}
              onChange={handleChange}
              disabled={!isEditing}
            />
            {errors.dob && <span className="dater-error">{errors.dob}</span>}
          </div>

          <div className="dater-field">
            <label htmlFor="prof-age">Calculated Age</label>
            <input
              id="prof-age"
              value={calculatedAge !== null ? `${calculatedAge} years (Auto-calculated)` : '—'}
              disabled
            />
          </div>

          <div className="dater-field">
            <label htmlFor="prof-gender">Gender</label>
            <select
              id="prof-gender"
              name="gender"
              value={form.gender}
              onChange={handleChange}
              disabled={!isEditing}
            >
              <option value="Man">Man</option>
              <option value="Woman">Woman</option>
              <option value="Prefer not to say">Prefer not to say</option>
            </select>
          </div>

          <div className="dater-field">
            <label htmlFor="prof-country">Country *</label>
            <input
              id="prof-country"
              name="country"
              value={form.country}
              onChange={handleChange}
              disabled={!isEditing}
            />
            {errors.country && <span className="dater-error">{errors.country}</span>}
          </div>

          <div className="dater-field">
            <label htmlFor="prof-state">State / Province</label>
            <input
              id="prof-state"
              name="state"
              value={form.state}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>

          <div className="dater-field">
            <label htmlFor="prof-city">City *</label>
            <input
              id="prof-city"
              name="city"
              value={form.city}
              onChange={handleChange}
              disabled={!isEditing}
            />
            {errors.city && <span className="dater-error">{errors.city}</span>}
          </div>
        </div>
      </section>

      {/* Background */}
      <section className="dater-card">
        <div className="dater-card__header">
          <h3 className="dater-card__title">
            <Globe2 size={19} /> Background
          </h3>
        </div>
        <div className="dater-form-grid dater-form-grid--3">
          <div className="dater-field">
            <label htmlFor="prof-religion">Religion *</label>
            <input
              id="prof-religion"
              name="religion"
              value={form.religion}
              onChange={handleChange}
              disabled={!isEditing}
            />
            {errors.religion && <span className="dater-error">{errors.religion}</span>}
          </div>

          <div className="dater-field">
            <label htmlFor="prof-denomination">Denomination</label>
            <input
              id="prof-denomination"
              name="denomination"
              value={form.denomination}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>

          <div className="dater-field">
            <label htmlFor="prof-ethnicity">Ethnicity</label>
            <input
              id="prof-ethnicity"
              name="ethnicity"
              value={form.ethnicity}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>
        </div>
      </section>

      {/* Professional Information */}
      <section className="dater-card">
        <div className="dater-card__header">
          <h3 className="dater-card__title">
            <Briefcase size={19} /> Professional Information
          </h3>
        </div>
        <div className="dater-form-grid">
          <div className="dater-field">
            <label htmlFor="prof-education">Education *</label>
            <input
              id="prof-education"
              name="education"
              value={form.education}
              onChange={handleChange}
              disabled={!isEditing}
            />
            {errors.education && <span className="dater-error">{errors.education}</span>}
          </div>

          <div className="dater-field">
            <label htmlFor="prof-occupation">Occupation *</label>
            <input
              id="prof-occupation"
              name="occupation"
              value={form.occupation}
              onChange={handleChange}
              disabled={!isEditing}
            />
            {errors.occupation && <span className="dater-error">{errors.occupation}</span>}
          </div>
        </div>
      </section>

      {/* Additional Details */}
      <section className="dater-card">
        <div className="dater-card__header">
          <h3 className="dater-card__title">
            <Sparkles size={19} /> Additional Details
          </h3>
        </div>
        <div className="dater-form-grid">
          <div className="dater-field">
            <label htmlFor="prof-height">Height</label>
            <input
              id="prof-height"
              name="height"
              value={form.height}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>

          <div className="dater-field">
            <label htmlFor="prof-marital">Marital Status</label>
            <select
              id="prof-marital"
              name="maritalStatus"
              value={form.maritalStatus}
              onChange={handleChange}
              disabled={!isEditing}
            >
              <option value="Never Married">Never Married</option>
              <option value="Divorced">Divorced</option>
              <option value="Widowed">Widowed</option>
            </select>
          </div>

          <div className="dater-field">
            <label htmlFor="prof-children">Number of Children</label>
            <select
              id="prof-children"
              name="childrenCount"
              value={form.childrenCount}
              onChange={handleChange}
              disabled={!isEditing}
            >
              <option value="0">0 (None)</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3+">3+</option>
            </select>
          </div>

          <div className="dater-field">
            <label htmlFor="prof-intention">Marriage Intention</label>
            <select
              id="prof-intention"
              name="marriageIntention"
              value={form.marriageIntention || 'Within 6–12 Months'}
              onChange={handleChange}
              disabled={!isEditing}
            >
              <option value="Within 3–6 Months">Within 3–6 Months</option>
              <option value="Within 6–12 Months">Within 6–12 Months</option>
              <option value="Within 1–2 Years">Within 1–2 Years</option>
              <option value="Ready After Proper Alignment">Ready After Proper Alignment</option>
            </select>
          </div>

          <div className="dater-field">
            <label htmlFor="prof-languages">Languages (comma separated)</label>
            <input
              id="prof-languages"
              name="languagesInput"
              value={form.languagesInput}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>

          <div className="dater-field dater-field--full">
            <label htmlFor="prof-interests">Interests (comma separated)</label>
            <input
              id="prof-interests"
              name="interestsInput"
              value={form.interestsInput}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>

          <div className="dater-field">
            <label htmlFor="prof-diet">Dietary Preference</label>
            <select
              id="prof-diet"
              value={form.lifestyle?.diet || 'Flexible'}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  lifestyle: { ...(prev.lifestyle || {}), diet: e.target.value },
                }))
              }
              disabled={!isEditing}
            >
              <option value="Flexible">Flexible</option>
              <option value="Vegetarian">Vegetarian</option>
              <option value="Vegan">Vegan</option>
              <option value="Halal">Halal</option>
              <option value="Kosher">Kosher</option>
              <option value="Eggetarian">Eggetarian</option>
              <option value="Non-Vegetarian">Non-Vegetarian</option>
            </select>
          </div>

          <div className="dater-field">
            <label htmlFor="prof-smoking">Smoking Habit</label>
            <select
              id="prof-smoking"
              value={form.lifestyle?.smoking || 'Non-Smoker'}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  lifestyle: { ...(prev.lifestyle || {}), smoking: e.target.value },
                }))
              }
              disabled={!isEditing}
            >
              <option value="Non-Smoker">Non-Smoker</option>
              <option value="Occasional">Occasional</option>
              <option value="Yes">Yes</option>
            </select>
          </div>

          <div className="dater-field">
            <label htmlFor="prof-drinking">Drinking Habit</label>
            <select
              id="prof-drinking"
              value={form.lifestyle?.drinking || 'No / Social'}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  lifestyle: { ...(prev.lifestyle || {}), drinking: e.target.value },
                }))
              }
              disabled={!isEditing}
            >
              <option value="No / Social">No / Social</option>
              <option value="Never">Never</option>
              <option value="Socially">Socially</option>
              <option value="Regularly">Regularly</option>
            </select>
          </div>

          <div className="dater-field">
            <label htmlFor="prof-familyValues">Family Values</label>
            <select
              id="prof-familyValues"
              value={form.lifestyle?.familyValues || 'Balanced Modern & Traditional'}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  lifestyle: { ...(prev.lifestyle || {}), familyValues: e.target.value },
                }))
              }
              disabled={!isEditing}
            >
              <option value="Balanced Modern & Traditional">Balanced Modern &amp; Traditional</option>
              <option value="Traditional">Traditional</option>
              <option value="Modern">Modern</option>
              <option value="Faith-Centered">Faith-Centered</option>
            </select>
          </div>

          <div className="dater-field dater-field--full">
            <label htmlFor="prof-about">About Me *</label>
            <textarea
              id="prof-about"
              name="aboutMe"
              rows="4"
              value={form.aboutMe}
              onChange={handleChange}
              disabled={!isEditing}
            />
            {errors.aboutMe && <span className="dater-error">{errors.aboutMe}</span>}
          </div>
        </div>
      </section>
    </form>
  );
}
