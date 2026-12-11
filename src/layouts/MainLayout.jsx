import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

const NO_FOOTER_ROUTES = ['/login', '/register'];

export default function MainLayout() {
  const { pathname } = useLocation();
  const hideFooter = NO_FOOTER_ROUTES.includes(pathname);

  return (
    <div className="app-shell">
      <Navbar />
      <main id="main-content">
        <Outlet />
      </main>
      {!hideFooter && <Footer />}
    </div>
  );
}
