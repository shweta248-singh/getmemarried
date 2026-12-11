import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Menu,
  Search,
  Bell,
  Sun,
  Moon,
  ChevronDown,
  ChevronRight,
  UserCog,
  ScrollText,
  Settings,
  ExternalLink,
  LogOut,
  Globe,
  Check,
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { useTheme } from '../../../context/ThemeContext';
import { useLanguage } from '../../../context/LanguageContext';

export default function AdminHeader({ pageTitle, onOpenMobileMenu, onRequestLogout }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const dropdownRef = useRef(null);
  const langRef = useRef(null);
  const navigate = useNavigate();

  const {
    adminProfile,
    unreadNotificationsCount,
    globalSearchQuery,
    setGlobalSearchQuery,
  } = useAdmin();
  const { isDark, toggleTheme } = useTheme();
  const { language, setLanguage, languages, t } = useLanguage();
  const activeLang = languages.find((l) => l.code === language) || languages[0];
  const pa = t.panels.admin;
  const pc = t.panels.common;

  useEffect(() => {
    const onDocClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
      if (langRef.current && !langRef.current.contains(e.target)) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigate('/admin/users');
  };

  return (
    <header className="gdn-header">
      <div className="gdn-header__left">
        <button
          type="button"
          className="gdn-header__menu-btn"
          onClick={onOpenMobileMenu}
          aria-label="Open Super Admin sidebar"
        >
          <Menu size={20} />
        </button>

        <div className="gdn-header__titles">
          <div className="gdn-header__breadcrumb" aria-label="Breadcrumb">
            <span>{pa.breadcrumbRoot}</span>
            <ChevronRight size={12} aria-hidden="true" />
            <span>{pageTitle}</span>
          </div>
          <h1 className="gdn-header__title">{pageTitle}</h1>
        </div>
      </div>

      <div className="gdn-header__right">
        <form className="gdn-header__search" onSubmit={handleSearchSubmit}>
          <Search size={15} aria-hidden="true" />
          <input
            type="search"
            value={globalSearchQuery}
            onChange={(e) => setGlobalSearchQuery(e.target.value)}
            placeholder={pa.searchPlaceholder}
            aria-label={pa.searchPlaceholder}
          />
        </form>

        <div className="gdn-header__profile-wrap" ref={langRef}>
          <button
            type="button"
            className="gdn-header__icon-btn"
            style={{
              width: 'auto',
              paddingInline: '0.62rem',
              gap: '0.3rem',
              borderRadius: '9999px',
              fontSize: '0.75rem',
              fontWeight: 600,
            }}
            onClick={() => setLangMenuOpen((prev) => !prev)}
            aria-expanded={langMenuOpen}
            aria-label="Select language"
          >
            <Globe size={15} />
            <span>{activeLang.shortLabel}</span>
          </button>

          {langMenuOpen && (
            <div className="gdn-header__dropdown" style={{ width: '165px' }} role="menu">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  className="gdn-header__dropdown-item"
                  onClick={() => {
                    setLanguage(lang.code);
                    setLangMenuOpen(false);
                  }}
                >
                  <span style={{ flex: 1 }}>{lang.nativeLabel}</span>
                  {lang.code === language && (
                    <Check size={14} style={{ color: 'var(--color-champagne-gold)' }} />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          className="gdn-header__icon-btn"
          onClick={toggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDark ? <Sun size={17} /> : <Moon size={17} />}
        </button>

        <Link
          to="/admin/notifications"
          className="gdn-header__icon-btn"
          aria-label={`Notifications (${unreadNotificationsCount} unread)`}
        >
          <Bell size={17} />
          {unreadNotificationsCount > 0 && (
            <span className="gdn-header__notif-badge">{unreadNotificationsCount}</span>
          )}
        </Link>

        <div className="gdn-header__profile-wrap" ref={dropdownRef}>
          <button
            type="button"
            className="gdn-header__profile-btn"
            onClick={() => setDropdownOpen((prev) => !prev)}
            aria-expanded={dropdownOpen}
            aria-label="Super Admin menu"
          >
            <img
              src={adminProfile.photo}
              alt={adminProfile.fullName}
              className="gdn-header__avatar"
            />
            <span className="gdn-header__user-name">{adminProfile.fullName}</span>
            <ChevronDown size={14} aria-hidden="true" />
          </button>

          {dropdownOpen && (
            <div className="gdn-header__dropdown" role="menu">
              <div className="gdn-header__dropdown-head">
                <strong>{adminProfile.fullName}</strong>
                <span>{adminProfile.id} • {pa.roleSubtitle}</span>
              </div>

              <Link
                to="/admin/profile"
                className="gdn-header__dropdown-item"
                onClick={() => setDropdownOpen(false)}
              >
                <UserCog size={15} />
                <span>{pa.nav.profile}</span>
              </Link>
              <Link
                to="/admin/audit-logs"
                className="gdn-header__dropdown-item"
                onClick={() => setDropdownOpen(false)}
              >
                <ScrollText size={15} />
                <span>{pa.nav.auditLogs}</span>
              </Link>
              <Link
                to="/admin/settings"
                className="gdn-header__dropdown-item"
                onClick={() => setDropdownOpen(false)}
              >
                <Settings size={15} />
                <span>{pa.nav.settings}</span>
              </Link>
              <Link
                to="/"
                className="gdn-header__dropdown-item"
                onClick={() => setDropdownOpen(false)}
              >
                <ExternalLink size={15} />
                <span>{pc.publicWebsite}</span>
              </Link>
              <button
                type="button"
                className="gdn-header__dropdown-item gdn-header__dropdown-item--danger"
                onClick={() => {
                  setDropdownOpen(false);
                  onRequestLogout();
                }}
              >
                <LogOut size={15} />
                <span>{pc.logout}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
