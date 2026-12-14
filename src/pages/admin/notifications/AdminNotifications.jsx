import { useMemo, useState } from 'react';
import { Bell, CheckCheck, Check, Eye, X } from 'lucide-react';
import Button from '../../../components/ui/Button';
import AdminStatusBadge from '../components/AdminStatusBadge';
import { useAdmin } from '../context/AdminContext';

const ADMIN_NOTIF_CATS = [
  'All',
  'New User Registration',
  'New Guardian Application',
  'New Verification Team Application',
  'New Complaint',
  'Account Suspension',
  'Verification Failure',
  'Escalated Case',
  'New Withdrawal Request',
  'Financial Alert',
  'System Alert',
];

export default function AdminNotifications() {
  const {
    notifications,
    unreadNotificationsCount,
    markNotificationRead,
    markAllNotificationsRead,
  } = useAdmin();

  const [category, setCategory] = useState('All');
  const [detail, setDetail] = useState(null);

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
              <Bell size={19} /> Governance Notifications ({unreadNotificationsCount} Unread)
            </h2>
            <p className="gdn-card__subtitle">
              Real-time platform alerts spanning registrations, safety complaints, verification overrides, and payouts.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label="Filter notifications by category"
              style={{
                padding: '0.45rem 0.7rem',
                borderRadius: '8px',
                border: '1px solid var(--color-border-light)',
                backgroundColor: 'var(--bg-input)',
                fontSize: '0.84rem',
              }}
            >
              {ADMIN_NOTIF_CATS.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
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
        </div>

        {filtered.length === 0 ? (
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            No notifications match this category.
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            {filtered.map((n) => (
              <article
                key={n.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '0.8rem',
                  padding: '0.9rem 1rem',
                  borderRadius: '12px',
                  backgroundColor: n.read ? 'var(--bg-page)' : 'var(--color-gold-tint)',
                  border: `1px solid ${n.read ? 'var(--color-border-light)' : 'var(--color-border-gold)'}`,
                }}
              >
                <div style={{ flex: '1 1 180px', minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap', marginBottom: '0.2rem' }}>
                    <AdminStatusBadge status={n.category} />
                    {!n.read && <span className="gdn-badge gdn-badge--success">Unread</span>}
                    <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{n.time}</span>
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-body)', fontSize: '0.94rem', fontWeight: 600 }}>
                    {n.title}
                  </h3>
                  <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>{n.message}</p>
                </div>

                <div style={{ display: 'flex', gap: '0.4rem' }}>
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={Eye}
                    onClick={() => {
                      if (!n.read) markNotificationRead(n.id);
                      setDetail(n);
                    }}
                  >
                    Detail
                  </Button>
                  {!n.read && (
                    <Button
                      variant="outline"
                      size="sm"
                      icon={Check}
                      onClick={() => markNotificationRead(n.id)}
                    >
                      Mark Read
                    </Button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {detail && (
        <div className="gdn-modal-backdrop" role="dialog" aria-modal="true" onClick={() => setDetail(null)}>
          <div className="gdn-modal gdn-modal--sm" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <AdminStatusBadge status={detail.category} />
              <button type="button" onClick={() => setDetail(null)} aria-label="Close">
                <X size={18} />
              </button>
            </div>
            <h3 style={{ fontSize: '1.18rem', marginBottom: '0.35rem' }}>{detail.title}</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
              {detail.message}
            </p>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Logged: {detail.time} • Notification ID: {detail.id}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
