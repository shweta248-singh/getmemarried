import { useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import GuardianSidebar from '../components/guardian/GuardianSidebar';
import GuardianHeader from '../components/guardian/GuardianHeader';
import ConfirmationModal from '../components/guardian/ConfirmationModal';
import { GuardianProvider } from '../context/GuardianContext';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import '../styles/guardian/GuardianLayout.css';
import '../styles/guardian/GuardianPages.css';

const ROUTE_TITLES = {
  '/guardian/dashboard': 'Guardian Overview',
  '/guardian/assignments': 'New Assignments',
  '/guardian/couples': 'My Couples',
  '/guardian/active-cases': 'Active Cases',
  '/guardian/reports': 'Submit Reports',
  '/guardian/escalations': 'Escalations',
  '/guardian/completed-cases': 'Completed Cases',
  '/guardian/wallet': 'Wallet & Earnings',
  '/guardian/withdrawals': 'Withdrawal Requests',
  '/guardian/notifications': 'Notifications',
  '/guardian/profile': 'My Profile',
  '/guardian/settings': 'Settings',
};

function GuardianShellInner() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);

  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { t } = useLanguage();

  const gNav = t.panels.guardian.nav;
  const routeTitles = {
    '/guardian/dashboard': gNav.dashboardTitle,
    '/guardian/assignments': gNav.assignments,
    '/guardian/couples': gNav.couples,
    '/guardian/active-cases': gNav.activeCases,
    '/guardian/reports': gNav.reportsTitle,
    '/guardian/escalations': gNav.escalations,
    '/guardian/completed-cases': gNav.completedCases,
    '/guardian/wallet': gNav.wallet,
    '/guardian/withdrawals': gNav.withdrawals,
    '/guardian/notifications': gNav.notifications,
    '/guardian/profile': gNav.profile,
    '/guardian/settings': gNav.settings,
  };

  const pageTitle = pathname.startsWith('/guardian/couples/')
    ? gNav.coupleDetails
    : routeTitles[pathname] || t.panels.guardian.portalName;

  useDocumentTitle(`${pageTitle} — GetMeMarried ${t.panels.guardian.portalName}`);

  const handleConfirmLogout = () => {
    setLogoutModalOpen(false);
    logout();
    navigate('/login');
  };

  return (
    <div className="gdn-shell">
      <GuardianSidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onRequestLogout={() => setLogoutModalOpen(true)}
      />

      <div className={`gdn-main ${sidebarCollapsed ? 'gdn-main--collapsed' : ''}`}>
        <GuardianHeader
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
        title={t.panels.guardian.logoutTitle}
        message={t.panels.guardian.logoutMessage}
        confirmLabel={t.panels.common.logout}
        variant="danger"
        onConfirm={handleConfirmLogout}
        onCancel={() => setLogoutModalOpen(false)}
      />
    </div>
  );
}

export default function GuardianLayout() {
  return (
    <GuardianProvider>
      <GuardianShellInner />
    </GuardianProvider>
  );
}
