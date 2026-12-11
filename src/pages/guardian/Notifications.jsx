import { useMemo, useState } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import Button from '../../components/ui/Button';
import NotificationList from '../../components/guardian/NotificationList';
import { useGuardian } from '../../context/GuardianContext';

const CATEGORIES = [
  'All',
  'New Assignment',
  'Assignment Updates',
  'Couple Updates',
  'Report Reminders',
  'Verification Updates',
  'Commission Updates',
  'Withdrawal Updates',
];

export default function Notifications() {
  const {
    notifications,
    unreadNotificationsCount,
    markNotificationRead,
    markAllNotificationsRead,
    deleteNotification,
  } = useGuardian();

  const [category, setCategory] = useState('All');

  const filtered = useMemo(() => {
    if (category === 'All') return notifications;
    return notifications.filter((n) => n.category === category);
  }, [notifications, category]);

  return (
    <div className="gdn-page">
      <section className="gdn-card">
        <div className="gdn-card__header">
          <div>
            <h2 className="gdn-card__title">
              <Bell size={19} /> Guardian Notifications
            </h2>
            <p className="gdn-card__subtitle">
              {unreadNotificationsCount} unread update{unreadNotificationsCount === 1 ? '' : 's'}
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

        <div className="gdn-tabs" style={{ marginBottom: '1.2rem' }}>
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

        <NotificationList
          notifications={filtered}
          onMarkRead={markNotificationRead}
          onDelete={deleteNotification}
        />
      </section>
    </div>
  );
}
