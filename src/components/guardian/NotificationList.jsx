import { Check, Trash2 } from 'lucide-react';
import Button from '../ui/Button';

export default function NotificationList({ notifications = [], onMarkRead, onDelete }) {
  if (notifications.length === 0) {
    return (
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
        No notifications in this category.
      </p>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {notifications.map((notif) => (
        <article
          key={notif.id}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.85rem',
            padding: '0.95rem 1.05rem',
            borderRadius: '12px',
            backgroundColor: notif.read ? 'var(--bg-page)' : 'var(--color-gold-tint)',
            border: `1px solid ${notif.read ? 'var(--color-border-light)' : 'var(--color-border-gold)'}`,
          }}
        >
          <div style={{ flex: '1 1 180px', minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.2rem' }}>
              <span className="gdn-badge gdn-badge--gold">{notif.category}</span>
              {!notif.read && <span className="gdn-badge gdn-badge--success">Unread</span>}
              <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{notif.time}</span>
            </div>
            <h3 style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', fontWeight: 600 }}>
              {notif.title}
            </h3>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
              {notif.message}
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.45rem' }}>
            {!notif.read && (
              <Button
                variant="outline"
                size="sm"
                icon={Check}
                iconPosition="left"
                onClick={() => onMarkRead(notif.id)}
              >
                Mark Read
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              icon={Trash2}
              iconPosition="left"
              onClick={() => onDelete(notif.id)}
            >
              Delete
            </Button>
          </div>
        </article>
      ))}
    </div>
  );
}
