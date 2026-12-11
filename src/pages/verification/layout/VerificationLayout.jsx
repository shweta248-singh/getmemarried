import { useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import VerificationSidebar from './VerificationSidebar';
import VerificationHeader from './VerificationHeader';
import ConfirmationModal from '../../../components/guardian/ConfirmationModal';
import { VerificationProvider } from '../context/VerificationContext';
import { useAuth } from '../../../context/AuthContext';
import { useLanguage } from '../../../context/LanguageContext';
import { useDocumentTitle } from '../../../hooks/useDocumentTitle';
import '../../../styles/guardian/GuardianLayout.css';
import '../../../styles/guardian/GuardianPages.css';
import '../../../styles/verification/VerificationPanel.css';

const ROUTE_TITLES = {
  '/verification/dashboard': 'Verification Dashboard',
  '/verification/requests': 'Incoming Requests',
  '/verification/cases': 'Verification Cases',
  '/verification/reports': 'Guardian Reports',
  '/verification/investigations': 'Investigations',
  '/verification/completed': 'Completed Verification',
  '/verification/notifications': 'Notifications',
  '/verification/wallet': 'Verification Wallet',
  '/verification/withdrawals': 'Withdrawals',
  '/verification/profile': 'My Profile',
  '/verification/settings': 'Settings',
};

function VerificationShellInner() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);

  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { t } = useLanguage();

  const vNav = t.panels.verification.nav;
  const routeTitles = {
    '/verification/dashboard': vNav.dashboardTitle,
    '/verification/requests': vNav.requests,
    '/verification/cases': vNav.cases,
    '/verification/reports': vNav.reports,
    '/verification/investigations': vNav.investigations,
    '/verification/completed': vNav.completed,
    '/verification/notifications': vNav.notifications,
    '/verification/wallet': vNav.walletTitle,
    '/verification/withdrawals': vNav.withdrawals,
    '/verification/profile': vNav.profile,
    '/verification/settings': vNav.settings,
  };

  const pageTitle = pathname.startsWith('/verification/cases/')
    ? vNav.caseDetail
    : routeTitles[pathname] || t.panels.verification.breadcrumbRoot;

  useDocumentTitle(`${pageTitle} — GetMeMarried ${t.panels.verification.breadcrumbRoot}`);

  const handleConfirmLogout = () => {
    setLogoutModalOpen(false);
    logout();
    navigate('/login');
  };

  return (
    <div className="gdn-shell">
      <VerificationSidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onRequestLogout={() => setLogoutModalOpen(true)}
      />

      <div className={`gdn-main ${sidebarCollapsed ? 'gdn-main--collapsed' : ''}`}>
        <VerificationHeader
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
        title={t.panels.verification.logoutTitle}
        message={t.panels.verification.logoutMessage}
        confirmLabel={t.panels.common.logout}
        variant="danger"
        onConfirm={handleConfirmLogout}
        onCancel={() => setLogoutModalOpen(false)}
      />
    </div>
  );
}

export default function VerificationLayout() {
  return (
    <VerificationProvider>
      <VerificationShellInner />
    </VerificationProvider>
  );
}
