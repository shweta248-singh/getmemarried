import { Inbox } from 'lucide-react';

export default function EmptyState({ icon: Icon = Inbox, title, message, action }) {
  return (
    <div className="gdn-card" style={{ textAlign: 'center', padding: '2.5rem 1.5rem' }}>
      <Icon
        size={34}
        style={{ color: 'var(--color-champagne-gold)', marginInline: 'auto', marginBottom: '0.65rem' }}
      />
      <h3 style={{ fontSize: '1.2rem', marginBottom: '0.35rem' }}>{title}</h3>
      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', maxWidth: 460, marginInline: 'auto' }}>
        {message}
      </p>
      {action && <div style={{ marginTop: '1rem' }}>{action}</div>}
    </div>
  );
}
