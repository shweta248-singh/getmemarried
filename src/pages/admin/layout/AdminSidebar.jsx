import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Heart,
  UserCheck,
  ShieldCheck,
  Link2,
  Sparkles,
  ClipboardList,
  FileCheck,
  FolderCheck,
  Flag,
  SearchCheck,
  TrendingUp,
  Percent,
  Wallet,
  Banknote,
  Receipt,
  Bell,
  ScrollText,
  Settings,
  UserCog,
  LogOut,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { useLanguage } from '../../../context/LanguageContext';

export default function AdminSidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  onRequestLogout,
}) {
  const { kpis, unreadNotificationsCount, verificationData } = useAdmin();
  const { t } = useLanguage();
  const aSec = t.panels.admin.sections;
  const aNav = t.panels.admin.nav;
  const common = t.panels.common;

  const sections = [
    {
      title: aSec.overview,
      items: [{ to: '/admin/dashboard', label: aNav.dashboard, icon: LayoutDashboard }],
    },
    {
      title: aSec.userManagement,
      items: [
        { to: '/admin/users', label: aNav.users, icon: Users, badge: kpis.totalUsers || null },
        { to: '/admin/daters', label: aNav.daters, icon: Heart },
        { to: '/admin/guardians', label: aNav.guardians, icon: UserCheck },
        {
          to: '/admin/guardian-applications',
          label: 'Guardian Applications',
          icon: FileCheck,
          badge: kpis.pendingGuardianApplications || null,
        },
        { to: '/admin/verification-team', label: aNav.verificationTeam, icon: ShieldCheck },
      ],
    },
    {
      title: aSec.relationshipManagement,
      items: [
        { to: '/admin/matches', label: aNav.matches, icon: Link2 },
        { to: '/admin/engagements', label: aNav.engagements, icon: Sparkles },
        { to: '/admin/assignments', label: aNav.assignments, icon: ClipboardList },
      ],
    },
    {
      title: aSec.verificationSafety,
      items: [
        {
          to: '/admin/verification',
          label: aNav.verification,
          icon: FolderCheck,
          badge: kpis.pendingVerification || null,
        },
        {
          to: '/admin/reports',
          label: aNav.reports,
          icon: Flag,
          badge: kpis.openComplaints || null,
        },
        {
          to: '/admin/investigations',
          label: aNav.investigations,
          icon: SearchCheck,
          badge: verificationData.investigations.filter((i) => i.status !== 'Resolved').length || null,
        },
      ],
    },
    {
      title: aSec.finance,
      items: [
        { to: '/admin/revenue', label: aNav.revenue, icon: TrendingUp },
        { to: '/admin/commissions', label: aNav.commissions, icon: Percent },
        { to: '/admin/wallets', label: aNav.wallets, icon: Wallet },
        {
          to: '/admin/withdrawals',
          label: aNav.withdrawals,
          icon: Banknote,
          badge: kpis.pendingWithdrawalsCount || null,
        },
        { to: '/admin/transactions', label: aNav.transactions, icon: Receipt },
      ],
    },
    {
      title: aSec.systemManagement,
      items: [
        {
          to: '/admin/notifications',
          label: aNav.notifications,
          icon: Bell,
          badge: unreadNotificationsCount || null,
        },
        { to: '/admin/audit-logs', label: aNav.auditLogs, icon: ScrollText },
        { to: '/admin/settings', label: aNav.settings, icon: Settings },
        { to: '/admin/profile', label: aNav.profile, icon: UserCog },
      ],
    },
  ];

  return (
    <>
      {mobileOpen && (
        <div className="gdn-sidebar-backdrop" onClick={onCloseMobile} aria-hidden="true" />
      )}

      <aside
        className={`gdn-sidebar ${collapsed ? 'gdn-sidebar--collapsed' : ''} ${
          mobileOpen ? 'gdn-sidebar--mobile-open' : ''
        }`}
        aria-label="Super Admin Control Centre Navigation"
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
                <span className="gdn-sidebar__logo-sub">{t.panels.admin.portalName}</span>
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
          {sections.map((section) => (
            <div key={section.title}>
              {!collapsed && <div className="adm-sidebar-group">{section.title}</div>}
              {section.items.map((item) => {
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
                    <Icon size={17} strokeWidth={1.85} aria-hidden="true" />
                    {!collapsed && <span className="gdn-sidebar__label">{item.label}</span>}
                    {item.badge ? <span className="gdn-sidebar__badge">{item.badge}</span> : null}
                  </NavLink>
                );
              })}
            </div>
          ))}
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
