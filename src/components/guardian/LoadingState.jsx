export default function LoadingState({ label = 'Loading Guardian workspace...' }) {
  return (
    <div className="gdn-card" style={{ textAlign: 'center', padding: '2.5rem' }}>
      <div
        className="gmm-btn__spinner"
        style={{
          width: 28,
          height: 28,
          marginInline: 'auto',
          marginBottom: '0.75rem',
          color: 'var(--color-champagne-gold)',
        }}
        aria-hidden="true"
      />
      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{label}</p>
    </div>
  );
}
