import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Inbox,
  FolderCheck,
  FileText,
  ShieldAlert,
  CheckCircle2,
  Bell,
  Wallet,
  Banknote,
  UserCheck,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import { useVerification } from '../context/VerificationContext';
import { useLanguage } from '../../../context/LanguageContext';

export default function VerificationSidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  onRequestLogout,
}) {
  const { stats, unreadNotificationsCount } = useVerification();
  const { t } = useLanguage();
  const vNav = t.panels.verification.nav;
  const common = t.panels.common;

  const navItems = [
    { to: '/verification/dashboard', label: vNav.dashboard, icon: LayoutDashboard },
    {
      to: '/verification/requests',
      label: vNav.requests,
      icon: Inbox,
      badge: stats.pendingVerification || null,
    },
    {
      to: '/verification/cases',
      label: vNav.cases,
      icon: FolderCheck,
      badge: stats.activeCases || null,
    },
    { to: '/verification/reports', label: vNav.reports, icon: FileText },
    {
      to: '/verification/investigations',
      label: vNav.investigations,
      icon: ShieldAlert,
      badge: stats.openInvestigations || null,
    },
    {
      to: '/verification/completed',
      label: vNav.completed,
      icon: CheckCircle2,
    },
    {
      to: '/verification/notifications',
      label: vNav.notifications,
      icon: Bell,
      badge: unreadNotificationsCount || null,
    },
    { to: '/verification/wallet', label: vNav.wallet, icon: Wallet },
    { to: '/verification/withdrawals', label: vNav.withdrawals, icon: Banknote },
    { to: '/verification/profile', label: vNav.profile, icon: UserCheck },
    { to: '/verification/settings', label: vNav.settings, icon: Settings },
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
        aria-label="Verification Team Navigation"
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
                <span className="gdn-sidebar__logo-sub">{t.panels.verification.portalName}</span>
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
