import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  Images,
  SlidersHorizontal,
  Compass,
  Heart,
  HeartHandshake,
  MessageSquare,
  Gem,
  ShieldCheck,
  Bell,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import { useDater } from '../../context/DaterContext';
import { useLanguage } from '../../context/LanguageContext';

export default function DaterSidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  onRequestLogout,
}) {
  const {
    receivedLikes,
    matches,
    unreadMessagesCount,
    engagements,
    unreadNotificationsCount,
  } = useDater();
  const { t } = useLanguage();
  const daterNav = t.panels.dater.nav;
  const common = t.panels.common;

  const navItems = [
    { to: '/dater/dashboard', label: daterNav.dashboard, icon: LayoutDashboard },
    { to: '/dater/profile', label: daterNav.profile, icon: User },
    { to: '/dater/photos', label: daterNav.photos, icon: Images },
    { to: '/dater/preferences', label: daterNav.preferences, icon: SlidersHorizontal },
    { to: '/dater/discover', label: daterNav.discover, icon: Compass },
    {
      to: '/dater/likes',
      label: daterNav.likes,
      icon: Heart,
      badge: receivedLikes.length || null,
    },
    {
      to: '/dater/matches',
      label: daterNav.matches,
      icon: HeartHandshake,
      badge: matches.length || null,
    },
    {
      to: '/dater/messages',
      label: daterNav.messages,
      icon: MessageSquare,
      badge: unreadMessagesCount || null,
    },
    {
      to: '/dater/engage',
      label: daterNav.engage,
      icon: Gem,
      badge: engagements.received.length || engagements.active.length || null,
    },
    { to: '/dater/guardian', label: daterNav.guardian, icon: ShieldCheck },
    {
      to: '/dater/notifications',
      label: daterNav.notifications,
      icon: Bell,
      badge: unreadNotificationsCount || null,
    },
    { to: '/dater/settings', label: daterNav.settings, icon: Settings },
  ];

  return (
    <>
      {mobileOpen && (
        <div
          className="dater-sidebar-backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`dater-sidebar ${collapsed ? 'dater-sidebar--collapsed' : ''} ${
          mobileOpen ? 'dater-sidebar--mobile-open' : ''
        }`}
        aria-label="Dater Dashboard Navigation"
      >
        <div className="dater-sidebar__top">
          <Link
            to="/"
            className="dater-sidebar__logo-link"
            title="Visit GetMeMarried Public Website"
            onClick={onCloseMobile}
          >
            <img
              src="/assets/images/brand-logo.png"
              alt="GetMeMarried"
              className="dater-sidebar__logo-img"
            />
            {!collapsed && (
              <span className="dater-sidebar__logo-text">
                <span className="dater-sidebar__logo-name">GetMeMarried</span>
                <span className="dater-sidebar__logo-sub">{t.panels.dater.portalName}</span>
              </span>
            )}
          </Link>

          <button
            type="button"
            className="dater-sidebar__collapse-btn"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>

          <button
            type="button"
            className="dater-sidebar__close-mobile"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="dater-sidebar__nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onCloseMobile}
                title={collapsed ? item.label : undefined}
                className={({ isActive }) =>
                  `dater-sidebar__link ${isActive ? 'dater-sidebar__link--active' : ''}`
                }
              >
                <Icon size={18} strokeWidth={1.85} aria-hidden="true" />
                {!collapsed && <span className="dater-sidebar__label">{item.label}</span>}
                {item.badge ? (
                  <span className="dater-sidebar__badge">{item.badge}</span>
                ) : null}
              </NavLink>
            );
          })}
        </nav>

        <div className="dater-sidebar__footer">
          <button
            type="button"
            className="dater-sidebar__logout"
            onClick={onRequestLogout}
            title={collapsed ? common.logout : undefined}
          >
            <LogOut size={18} aria-hidden="true" />
            {!collapsed && <span>{common.logout}</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
