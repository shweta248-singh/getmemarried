import { useEffect, useState } from 'react';
import { SlidersHorizontal, Save, RotateCcw, CheckCircle2 } from 'lucide-react';
import Button from '../../components/ui/Button';
import SearchableSelect from '../../components/dater/SearchableSelect';
import { INITIAL_PREFERENCES, PREFERENCE_OPTIONS } from '../../data/daterMockData';
import { useDater } from '../../context/DaterContext';

export default function Preferences() {
  const { preferences, savePreferences, resetPreferences } = useDater();
  const [form, setForm] = useState(preferences);
  const [saving, setSaving] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setForm(preferences);
  }, [preferences]);

  const handleField = (key, val) => {
    setForm((prev) => ({ ...prev, [key]: val }));
    setError('');
  };

  const handleLifestyleField = (key, val) => {
    setForm((prev) => ({
      ...prev,
      lifestyle: {
        ...(prev.lifestyle || {}),
        [key]: val,
      },
    }));
    setError('');
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (Number(form.ageMin) < 18 || Number(form.ageMax) < Number(form.ageMin)) {
      setError('Minimum age must be 18+ and cannot exceed maximum age.');
      return;
    }
    setSaving(true);
    try {
      await savePreferences({
        ...form,
        ageMin: Number(form.ageMin),
        ageMax: Number(form.ageMax),
      });
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 3500);
    } catch (err) {
      setError(err?.message || 'Could not save preferences right now.');
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    setSaving(true);
    setError('');
    setSavedToast(false);
    try {
      const reset = await resetPreferences();
      setForm(reset || INITIAL_PREFERENCES);
    } catch (err) {
      setError(err?.message || 'Unable to reset preferences.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="dater-page" onSubmit={handleSave} noValidate>
      <section className="dater-card">
        <div className="dater-card__header">
          <div>
            <h2 className="dater-card__title">
              <SlidersHorizontal size={19} /> Partner Preferences
            </h2>
            <p className="dater-card__subtitle">
              Guide your Discover feed with thoughtful preferences for age, location, background,
              and marriage timeline.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <Button
              type="button"
              variant="outline"
              size="sm"
              icon={RotateCcw}
              iconPosition="left"
              onClick={handleReset}
            >
              Reset
            </Button>
            <Button type="submit" variant="gold" size="sm" icon={Save} iconPosition="left" loading={saving}>
              {saving ? 'Saving...' : 'Save Preferences'}
            </Button>
          </div>
        </div>

        {savedToast && (
          <div className="dater-toast" role="status" style={{ marginBottom: '1rem' }}>
            <CheckCircle2 size={17} />
            <span>Partner preferences saved to your account and applied to Discover.</span>
          </div>
        )}

        {error && (
          <p className="dater-error" style={{ marginBottom: '0.85rem' }}>
            {error}
          </p>
        )}

        <div className="dater-form-grid">
          <div className="dater-field">
            <label htmlFor="pref-ageMin">Preferred Minimum Age (18+)</label>
            <input
              id="pref-ageMin"
              type="number"
              min="18"
              max="80"
              value={form.ageMin}
              onChange={(e) => handleField('ageMin', e.target.value)}
            />
          </div>

          <div className="dater-field">
            <label htmlFor="pref-ageMax">Preferred Maximum Age</label>
            <input
              id="pref-ageMax"
              type="number"
              min="18"
              max="85"
              value={form.ageMax}
              onChange={(e) => handleField('ageMax', e.target.value)}
            />
          </div>

          <SearchableSelect
            id="pref-country"
            label="Preferred Country"
            value={form.country}
            options={PREFERENCE_OPTIONS.countries}
            onChange={(val) => handleField('country', val)}
          />

          <SearchableSelect
            id="pref-state"
            label="Preferred State"
            value={form.state}
            options={PREFERENCE_OPTIONS.states}
            onChange={(val) => handleField('state', val)}
          />

          <SearchableSelect
            id="pref-city"
            label="Preferred City"
            value={form.city}
            options={PREFERENCE_OPTIONS.cities}
            onChange={(val) => handleField('city', val)}
          />

          <SearchableSelect
            id="pref-religion"
            label="Preferred Religion"
            value={form.religion}
            options={PREFERENCE_OPTIONS.religions}
            onChange={(val) => handleField('religion', val)}
          />

          <SearchableSelect
            id="pref-denomination"
            label="Preferred Denomination"
            value={form.denomination}
            options={PREFERENCE_OPTIONS.denominations}
            onChange={(val) => handleField('denomination', val)}
          />

          <SearchableSelect
            id="pref-ethnicity"
            label="Preferred Ethnicity"
            value={form.ethnicity}
            options={PREFERENCE_OPTIONS.ethnicities}
            onChange={(val) => handleField('ethnicity', val)}
          />

          <SearchableSelect
            id="pref-education"
            label="Preferred Education"
            value={form.education}
            options={PREFERENCE_OPTIONS.educations}
            onChange={(val) => handleField('education', val)}
          />

          <SearchableSelect
            id="pref-occupation"
            label="Preferred Occupation"
            value={form.occupation}
            options={PREFERENCE_OPTIONS.occupations}
            onChange={(val) => handleField('occupation', val)}
          />

          <div className="dater-field">
            <label htmlFor="pref-marital">Preferred Marital Status</label>
            <select
              id="pref-marital"
              value={form.maritalStatus}
              onChange={(e) => handleField('maritalStatus', e.target.value)}
            >
              {PREFERENCE_OPTIONS.maritalStatuses.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="dater-field">
            <label htmlFor="pref-intention">Preferred Marriage Intention</label>
            <select
              id="pref-intention"
              value={form.marriageIntention}
              onChange={(e) => handleField('marriageIntention', e.target.value)}
            >
              {PREFERENCE_OPTIONS.intentions.map((i) => (
                <option key={i} value={i}>
                  {i}
                </option>
              ))}
            </select>
          </div>

          <div className="dater-field">
            <label htmlFor="pref-heightMin">Preferred Minimum Height</label>
            <select
              id="pref-heightMin"
              value={form.heightMin}
              onChange={(e) => handleField('heightMin', e.target.value)}
            >
              {PREFERENCE_OPTIONS.heights.map((h) => (
                <option key={h} value={h}>
                  {h}
                </option>
              ))}
            </select>
          </div>

          <div className="dater-field">
            <label htmlFor="pref-heightMax">Preferred Maximum Height</label>
            <select
              id="pref-heightMax"
              value={form.heightMax}
              onChange={(e) => handleField('heightMax', e.target.value)}
            >
              {PREFERENCE_OPTIONS.heights.map((h) => (
                <option key={h} value={h}>
                  {h}
                </option>
              ))}
            </select>
          </div>

          <div className="dater-field">
            <label htmlFor="pref-diet">Preferred Diet</label>
            <select
              id="pref-diet"
              value={form.lifestyle?.diet || 'Open to Any'}
              onChange={(e) => handleLifestyleField('diet', e.target.value)}
            >
              <option value="Open to Any">Open to Any</option>
              <option value="Vegetarian">Vegetarian</option>
              <option value="Vegan">Vegan</option>
              <option value="Halal">Halal</option>
              <option value="Flexible">Flexible</option>
            </select>
          </div>

          <div className="dater-field">
            <label htmlFor="pref-familyValues">Preferred Family Values</label>
            <select
              id="pref-familyValues"
              value={form.lifestyle?.familyValues || 'Open to Any'}
              onChange={(e) => handleLifestyleField('familyValues', e.target.value)}
            >
              <option value="Open to Any">Open to Any</option>
              <option value="Balanced Modern & Traditional">Balanced Modern &amp; Traditional</option>
              <option value="Traditional">Traditional</option>
              <option value="Modern">Modern</option>
              <option value="Faith-Centered">Faith-Centered</option>
            </select>
          </div>
        </div>
      </section>
    </form>
  );
}
