import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  ClipboardList,
  Users,
  Briefcase,
  FileText,
  AlertTriangle,
  CheckSquare,
  Wallet,
  Banknote,
  Bell,
  UserCheck,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import { useGuardian } from '../../context/GuardianContext';
import { useLanguage } from '../../context/LanguageContext';

export default function GuardianSidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  onRequestLogout,
}) {
  const { stats, escalations, unreadNotificationsCount } = useGuardian();
  const { t } = useLanguage();
  const gNav = t.panels.guardian.nav;
  const common = t.panels.common;

  const navItems = [
    { to: '/guardian/dashboard', label: gNav.dashboard, icon: LayoutDashboard },
    {
      to: '/guardian/assignments',
      label: gNav.assignments,
      icon: ClipboardList,
      badge: stats.newAssignments + stats.pendingAssignments || null,
    },
    { to: '/guardian/couples', label: gNav.couples, icon: Users, badge: stats.activeCouples || null },
    { to: '/guardian/active-cases', label: gNav.activeCases, icon: Briefcase },
    {
      to: '/guardian/reports',
      label: gNav.reports,
      icon: FileText,
      badge: stats.pendingReports || null,
    },
    {
      to: '/guardian/escalations',
      label: gNav.escalations,
      icon: AlertTriangle,
      badge: escalations.length || null,
    },
    { to: '/guardian/completed-cases', label: gNav.completedCases, icon: CheckSquare },
    { to: '/guardian/wallet', label: gNav.wallet, icon: Wallet },
    { to: '/guardian/withdrawals', label: gNav.withdrawals, icon: Banknote },
    {
      to: '/guardian/notifications',
      label: gNav.notifications,
      icon: Bell,
      badge: unreadNotificationsCount || null,
    },
    { to: '/guardian/profile', label: gNav.profile, icon: UserCheck },
    { to: '/guardian/settings', label: gNav.settings, icon: Settings },
  ];

  return (
    <>
      {mobileOpen && (
        <div
          className="gdn-sidebar-backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`gdn-sidebar ${collapsed ? 'gdn-sidebar--collapsed' : ''} ${
          mobileOpen ? 'gdn-sidebar--mobile-open' : ''
        }`}
        aria-label="Guardian Panel Navigation"
      >
        <div className="gdn-sidebar__top">
          <Link
            to="/"
            className="gdn-sidebar__logo-link"
            title="Visit GetMeMarried Public Website"
            onClick={onCloseMobile}
          >
            <img
              src="/assets/images/brand-logo.png"
              alt="GetMeMarried"
              className="gdn-sidebar__logo-img"
            />
            {!collapsed && (
              <span className="gdn-sidebar__logo-text">
                <span className="gdn-sidebar__logo-name">GetMeMarried</span>
                <span className="gdn-sidebar__logo-sub">{t.panels.guardian.portalName}</span>
              </span>
            )}
          </Link>

          <button
            type="button"
            className="gdn-sidebar__collapse-btn"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>

          <button
            type="button"
            className="gdn-sidebar__close-mobile"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="gdn-sidebar__nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onCloseMobile}
                title={collapsed ? item.label : undefined}
                className={({ isActive }) =>
                  `gdn-sidebar__link ${isActive ? 'gdn-sidebar__link--active' : ''}`
                }
              >
                <Icon size={18} strokeWidth={1.85} aria-hidden="true" />
                {!collapsed && <span className="gdn-sidebar__label">{item.label}</span>}
                {item.badge ? <span className="gdn-sidebar__badge">{item.badge}</span> : null}
              </NavLink>
            );
          })}
        </nav>

        <div className="gdn-sidebar__footer">
          <button
            type="button"
            className="gdn-sidebar__logout"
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
