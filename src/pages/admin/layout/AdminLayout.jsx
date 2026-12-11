import { useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import AdminHeader from './AdminHeader';
import ConfirmationModal from '../../../components/guardian/ConfirmationModal';
import { AdminProvider } from '../context/AdminContext';
import { useAuth } from '../../../context/AuthContext';
import { useLanguage } from '../../../context/LanguageContext';
import { useDocumentTitle } from '../../../hooks/useDocumentTitle';
import '../../../styles/guardian/GuardianLayout.css';
import '../../../styles/guardian/GuardianPages.css';
import '../../../styles/verification/VerificationPanel.css';
import '../../../styles/admin/AdminPanel.css';

const ROUTE_TITLES = {
  '/admin/dashboard': 'Executive Dashboard',
  '/admin/users': 'All Users',
  '/admin/daters': 'Dater Management',
  '/admin/guardians': 'Guardian Management',
  '/admin/guardian-applications': 'Guardian Applications',
  '/admin/verification-team': 'Verification Team',
  '/admin/matches': 'Platform Matches',
  '/admin/engagements': 'GetMe Engage Oversight',
  '/admin/assignments': 'Guardian Assignments',
  '/admin/verification': 'Verification Case Oversight',
  '/admin/reports': 'Reports & Complaints',
  '/admin/investigations': 'Platform Investigations',
  '/admin/finance': 'Finance Overview',
  '/admin/revenue': 'Revenue Dashboard',
  '/admin/commissions': 'Commission Management',
  '/admin/wallets': 'Wallet Management',
  '/admin/withdrawals': 'Withdrawal Requests',
  '/admin/transactions': 'Transaction Ledger',
  '/admin/notifications': 'Admin Notifications',
  '/admin/audit-logs': 'Audit Logs',
  '/admin/settings': 'System Settings',
  '/admin/profile': 'Admin Profile',
};

function AdminShellInner() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);

  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { t } = useLanguage();

  const aNav = t.panels.admin.nav;
  const routeTitles = {
    '/admin/dashboard': aNav.dashboardTitle,
    '/admin/users': aNav.users,
    '/admin/daters': aNav.datersTitle,
    '/admin/guardians': aNav.guardiansTitle,
    '/admin/guardian-applications': 'Guardian Applications',
    '/admin/verification-team': aNav.verificationTeam,
    '/admin/matches': aNav.matchesTitle,
    '/admin/engagements': aNav.engagementsTitle,
    '/admin/assignments': aNav.assignments,
    '/admin/verification': aNav.verificationTitle,
    '/admin/reports': aNav.reports,
    '/admin/investigations': aNav.investigationsTitle,
    '/admin/finance': aNav.financeTitle,
    '/admin/revenue': aNav.revenueTitle,
    '/admin/commissions': aNav.commissions,
    '/admin/wallets': aNav.wallets,
    '/admin/withdrawals': aNav.withdrawals,
    '/admin/transactions': aNav.transactionsTitle,
    '/admin/notifications': aNav.notificationsTitle,
    '/admin/audit-logs': aNav.auditLogs,
    '/admin/settings': aNav.settings,
    '/admin/profile': aNav.profile,
  };

  const pageTitle = pathname.startsWith('/admin/users/')
    ? aNav.userDetail
    : pathname.startsWith('/admin/reports/')
      ? aNav.reportDetail
      : routeTitles[pathname] || t.panels.admin.portalName;

  useDocumentTitle(`${pageTitle} — GetMeMarried ${t.panels.admin.portalName}`);

  const handleConfirmLogout = () => {
    setLogoutModalOpen(false);
    logout();
    navigate('/login');
  };

  return (
    <div className="gdn-shell">
      <AdminSidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onRequestLogout={() => setLogoutModalOpen(true)}
      />

      <div className={`gdn-main ${sidebarCollapsed ? 'gdn-main--collapsed' : ''}`}>
        <AdminHeader
          pageTitle={pageTitle}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onRequestLogout={() => setLogoutModalOpen(true)}
        />

        <main className="gdn-content">
          <Outlet />
        </main>
      </div>

      <ConfirmationModal
        open={logoutModalOpen}
        title={t.panels.admin.logoutTitle}
        message={t.panels.admin.logoutMessage}
        confirmLabel={t.panels.common.logout}
        variant="danger"
        onConfirm={handleConfirmLogout}
        onCancel={() => setLogoutModalOpen(false)}
      />
    </div>
  );
}

export default function AdminLayout() {
  return (
    <AdminProvider>
      <AdminShellInner />
    </AdminProvider>
  );
}
