import { useRef, useState } from 'react';
import {
  Upload,
  Star,
  Trash2,
  Eye,
  Info,
  X,
  CheckCircle2,
  Images,
  ArrowUp,
  ArrowDown,
} from 'lucide-react';
import Button from '../../components/ui/Button';
import ConfirmDialog from '../../components/dater/ConfirmDialog';
import { useDater } from '../../context/DaterContext';

export default function Photos() {
  const { photos, primaryPhoto, addPhoto, setPrimaryPhotoById, deletePhotoById, reorderPhotoById } = useDater();
  const fileInputRef = useRef(null);

  const [caption, setCaption] = useState('');
  const [previewPhoto, setPreviewPhoto] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setNotice('');

    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file (JPG, PNG, or WebP).');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('Please choose an image smaller than 5 MB.');
      return;
    }

    setUploading(true);
    try {
      await addPhoto(file, caption.trim() || file.name);
      setCaption('');
      setNotice('Photo uploaded and saved to your gallery.');
      setTimeout(() => setNotice(''), 3500);
    } catch (err) {
      setError(err?.message || 'Unable to upload photo right now.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="dater-page">
      {/* Primary Photo & Upload Instructions */}
      <div className="dater-overview-grid">
        <section className="dater-card">
          <div className="dater-card__header">
            <h2 className="dater-card__title">
              <Star size={19} /> Primary Profile Photo
            </h2>
            <span className="dater-badge dater-badge--gold">Visible to Matches</span>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', alignItems: 'center' }}>
            <img
              src={primaryPhoto}
              alt="Primary profile"
              style={{
                width: 150,
                height: 185,
                objectFit: 'cover',
                objectPosition: 'center 20%',
                borderRadius: '14px',
                border: '2px solid var(--color-champagne-gold)',
              }}
            />
            <div style={{ flex: '1 1 200px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <h3 style={{ fontSize: '1.15rem' }}>Your Main Introduction Portrait</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                This photo appears in Discover, Likes, Matches, and your top Dashboard header.
                Choose a clear, well-lit portrait with a warm expression.
              </p>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Total gallery photos: {photos.length}
              </span>
            </div>
          </div>
        </section>

        <section className="dater-card">
          <div className="dater-card__header">
            <h2 className="dater-card__title">
              <Upload size={19} /> Upload Photo
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div className="dater-field">
              <label htmlFor="photo-caption">Optional Caption</label>
              <input
                id="photo-caption"
                type="text"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="e.g., Family Diwali Celebration"
              />
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />

            <Button
              variant="gold"
              icon={Upload}
              iconPosition="left"
              loading={uploading}
              onClick={() => fileInputRef.current?.click()}
            >
              {uploading ? 'Uploading Photo...' : 'Choose Image From Device'}
            </Button>

            {error && <span className="dater-error">{error}</span>}
            {notice && (
              <div className="dater-toast" role="status">
                <CheckCircle2 size={16} />
                <span>{notice}</span>
              </div>
            )}

            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.5rem',
                fontSize: '0.78rem',
                color: 'var(--text-secondary)',
                padding: '0.65rem 0.8rem',
                borderRadius: '8px',
                backgroundColor: 'var(--bg-page)',
                border: '1px solid var(--color-border-light)',
              }}
            >
              <Info size={16} style={{ color: 'var(--color-champagne-gold)', flexShrink: 0, marginTop: 2 }} />
              <span>
                <strong>Upload Guidelines:</strong> Clear solo portraits work best (JPG, PNG, or WebP
                under 5 MB). Uploaded images are validated securely and saved to your account gallery.
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* Additional Photo Gallery */}
      <section className="dater-card">
        <div className="dater-card__header">
          <h2 className="dater-card__title">
            <Images size={19} /> Photo Gallery ({photos.length})
          </h2>
        </div>

        {photos.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            No photos uploaded yet. Use the upload panel above to preview your first photo.
          </p>
        ) : (
          <div className="dater-photos-grid">
            {photos.map((item, idx) => (
              <article
                key={item.id}
                className={`dater-photo-card ${item.isPrimary ? 'dater-photo-card--primary' : ''}`}
              >
                <div className="dater-photo-card__img-wrap">
                  <img src={item.url} alt={item.caption} />
                  {item.isPrimary && (
                    <span className="dater-profile-card__compat">
                      <Star size={11} style={{ display: 'inline', marginRight: 4 }} />
                      Primary
                    </span>
                  )}
                </div>

                <div className="dater-photo-card__footer">
                  <strong style={{ fontSize: '0.88rem', color: 'var(--text-heading)' }}>
                    {item.caption}
                  </strong>
                  <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                    Added {item.uploadedAt}
                  </span>

                  <div className="dater-photo-card__actions">
                    <Button
                      variant="outline"
                      size="sm"
                      icon={Eye}
                      iconPosition="left"
                      onClick={() => setPreviewPhoto(item)}
                    >
                      Preview
                    </Button>

                    {!item.isPrimary && (
                      <Button
                        variant="primary"
                        size="sm"
                        icon={Star}
                        iconPosition="left"
                        onClick={() => setPrimaryPhotoById(item.id)}
                      >
                        Set Primary
                      </Button>
                    )}

                    <Button
                      variant="ghost"
                      size="sm"
                      icon={ArrowUp}
                      disabled={idx === 0}
                      onClick={() => reorderPhotoById(item.id, 'up')}
                      aria-label="Move photo earlier"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      icon={ArrowDown}
                      disabled={idx === photos.length - 1}
                      onClick={() => reorderPhotoById(item.id, 'down')}
                      aria-label="Move photo later"
                    />

                    <Button
                      variant="ghost"
                      size="sm"
                      icon={Trash2}
                      iconPosition="left"
                      onClick={() => setDeleteTarget(item)}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Lightbox Image Preview Modal */}
      {previewPhoto && (
        <div
          className="dater-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setPreviewPhoto(null)}
        >
          <div className="dater-modal dater-modal--sm" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '0.85rem',
              }}
            >
              <h3 style={{ fontSize: '1.15rem' }}>{previewPhoto.caption}</h3>
              <button type="button" onClick={() => setPreviewPhoto(null)} aria-label="Close preview">
                <X size={18} />
              </button>
            </div>
            <img
              src={previewPhoto.url}
              alt={previewPhoto.caption}
              style={{
                width: '100%',
                maxHeight: '65vh',
                objectFit: 'contain',
                borderRadius: '12px',
              }}
            />
          </div>
        </div>
      )}

      {/* Confirm Delete Photo */}
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Photo?"
        message={`Remove "${deleteTarget?.caption}" from your demonstration photo gallery?`}
        confirmLabel="Delete Photo"
        variant="danger"
        onConfirm={() => {
          if (deleteTarget) deletePhotoById(deleteTarget.id);
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
