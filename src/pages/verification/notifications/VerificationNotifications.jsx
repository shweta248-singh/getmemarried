import { useMemo, useState } from 'react';
import { Bell, CheckCheck, Trash2, Check, ExternalLink } from 'lucide-react';
import Button from '../../../components/ui/Button';
import VerificationStatusBadge from '../components/VerificationStatusBadge';
import { useVerification } from '../context/VerificationContext';

const CATEGORIES = [
  'All',
  'New Guardian Report',
  'More Information Received',
  'Case Flagged',
  'Case Decision',
  'Withdrawal Update',
];

export default function VerificationNotifications() {
  const {
    notifications,
    unreadNotificationsCount,
    markNotificationRead,
    markAllNotificationsRead,
    deleteNotification,
  } = useVerification();

  const [category, setCategory] = useState('All');

  const filtered = useMemo(
    () =>
      category === 'All'
        ? notifications
        : notifications.filter((n) => n.category === category),
    [notifications, category]
  );

  return (
    <div className="gdn-page">
      <section className="gdn-card">
        <div className="gdn-card__header">
          <div>
            <h2 className="gdn-card__title">
              <Bell size={19} /> Verification Notifications ({unreadNotificationsCount} Unread)
            </h2>
            <p className="gdn-card__subtitle">
              Real-time alerts for incoming Guardian reports, flagged cases, officer decisions, and payout updates.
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
            Mark All Read
          </Button>
        </div>

        <div className="gdn-tabs" style={{ marginBottom: '1rem' }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`gdn-tab ${category === cat ? 'gdn-tab--active' : ''}`}
              onClick={() => setCategory(cat)}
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
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {filtered.map((notif) => (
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
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.25rem' }}>
                    <VerificationStatusBadge status={notif.category} />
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

                <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                  {notif.caseId && notif.caseId.startsWith('GMM-VRF-') && (
                    <Button
                      to={`/verification/cases/${notif.caseId}`}
                      variant="gold"
                      size="sm"
                      icon={ExternalLink}
                    >
                      Open Case
                    </Button>
                  )}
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
