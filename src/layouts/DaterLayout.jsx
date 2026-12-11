import { useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import DaterSidebar from '../components/dater/DaterSidebar';
import DaterHeader from '../components/dater/DaterHeader';
import ConfirmDialog from '../components/dater/ConfirmDialog';
import { DaterProvider } from '../context/DaterContext';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import '../styles/dater/DaterLayout.css';
import '../styles/dater/DaterPages.css';

const ROUTE_TITLES = {
  '/dater/dashboard': 'Overview',
  '/dater/profile': 'My Profile',
  '/dater/photos': 'My Photos',
  '/dater/preferences': 'Partner Preferences',
  '/dater/discover': 'Discover Partners',
  '/dater/likes': 'Likes',
  '/dater/matches': 'Mutual Matches',
  '/dater/messages': 'Messages',
  '/dater/engage': 'GetMe Engage',
  '/dater/guardian': 'My Guardian',
  '/dater/notifications': 'Notifications',
  '/dater/settings': 'Settings',
};

const SEARCH_VISIBLE_ROUTES = [
  '/dater/dashboard',
  '/dater/discover',
  '/dater/matches',
  '/dater/likes',
];

function DaterShellInner() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);

  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { t } = useLanguage();

  const daterNav = t.panels.dater.nav;
  const routeTitles = {
    '/dater/dashboard': daterNav.dashboard,
    '/dater/profile': daterNav.profile,
    '/dater/photos': daterNav.photos,
    '/dater/preferences': daterNav.preferences,
    '/dater/discover': daterNav.discoverTitle,
    '/dater/likes': daterNav.likes,
    '/dater/matches': daterNav.matchesTitle,
    '/dater/messages': daterNav.messages,
    '/dater/engage': daterNav.engage,
    '/dater/guardian': daterNav.guardian,
    '/dater/notifications': daterNav.notifications,
    '/dater/settings': daterNav.settings,
  };

  const pageTitle = routeTitles[pathname] || t.panels.dater.breadcrumbRoot;
  const showSearch = SEARCH_VISIBLE_ROUTES.includes(pathname);

  useDocumentTitle(`${pageTitle} — GetMeMarried ${t.panels.dater.breadcrumbRoot}`);

  const handleConfirmLogout = () => {
    setLogoutModalOpen(false);
    logout();
    navigate('/login');
  };

  return (
    <div className="dater-shell">
      <DaterSidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onRequestLogout={() => setLogoutModalOpen(true)}
      />

      <div className={`dater-main ${sidebarCollapsed ? 'dater-main--collapsed' : ''}`}>
        <DaterHeader
          pageTitle={pageTitle}
          showSearch={showSearch}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onRequestLogout={() => setLogoutModalOpen(true)}
        />

        <main className="dater-content">
          <Outlet />
        </main>
      </div>

      <ConfirmDialog
        open={logoutModalOpen}
        title={t.panels.dater.logoutTitle}
        message={t.panels.dater.logoutMessage}
        confirmLabel={t.panels.common.logout}
        variant="danger"
        onConfirm={handleConfirmLogout}
        onCancel={() => setLogoutModalOpen(false)}
      />
    </div>
  );
}

export default function DaterLayout() {
  return (
    <DaterProvider>
      <DaterShellInner />
    </DaterProvider>
  );
}
