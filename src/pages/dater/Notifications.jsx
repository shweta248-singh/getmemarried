import { useMemo, useState } from 'react';
import { Bell, CheckCheck, Trash2, Check } from 'lucide-react';
import Button from '../../components/ui/Button';
import { useDater } from '../../context/DaterContext';

const CATEGORIES = [
  'All',
  'Likes',
  'Matches',
  'Messages',
  'Engagement',
  'Guardian Assignment',
  'Verification',
  'Account Alerts',
];

export default function Notifications() {
  const {
    notifications,
    unreadNotificationsCount,
    markNotificationRead,
    markAllNotificationsRead,
    deleteNotification,
  } = useDater();

  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return notifications;
    return notifications.filter((n) => n.category === activeCategory);
  }, [notifications, activeCategory]);

  return (
    <div className="dater-page">
      <section className="dater-card">
        <div className="dater-card__header">
          <div>
            <h2 className="dater-card__title">
              <Bell size={19} /> Notification Centre
            </h2>
            <p className="dater-card__subtitle">
              {unreadNotificationsCount} unread alert{unreadNotificationsCount === 1 ? '' : 's'} across
              your journey milestones.
            </p>
          </div>

          <Button
            variant="outline"
            size="sm"
            icon={CheckCheck}
            iconPosition="left"
            disabled={unreadNotificationsCount === 0}
            onClick={markAllNotificationsRead}
          >
            Mark All as Read
          </Button>
        </div>

        {/* Category Filter Tabs */}
        <div className="dater-tabs" style={{ marginBottom: '1.25rem' }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`dater-tab ${activeCategory === cat ? 'dater-tab--active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            No notifications in this category.
          </p>
        ) : (
          <div className="dater-activity-list">
            {filtered.map((notif) => (
              <article
                key={notif.id}
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.9rem',
                  padding: '0.95rem 1.05rem',
                  borderRadius: '12px',
                  backgroundColor: notif.read ? 'var(--bg-page)' : 'var(--color-gold-tint)',
                  border: `1px solid ${notif.read ? 'var(--color-border-light)' : 'var(--color-border-gold)'}`,
                }}
              >
                <div style={{ flex: '1 1 180px', minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.2rem' }}>
                    <span className="dater-badge dater-badge--gold">{notif.category}</span>
                    {!notif.read && <span className="dater-badge dater-badge--success">Unread</span>}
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
                      onClick={() => markNotificationRead(notif.id)}
                    >
                      Mark Read
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={Trash2}
                    iconPosition="left"
                    onClick={() => deleteNotification(notif.id)}
                  >
                    Delete
                  </Button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
