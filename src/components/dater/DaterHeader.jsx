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
  User,
  SlidersHorizontal,
  Settings,
  ExternalLink,
  LogOut,
  Globe,
  Check,
} from 'lucide-react';
import { useDater } from '../../context/DaterContext';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';

export default function DaterHeader({
  pageTitle,
  showSearch = false,
  onOpenMobileMenu,
  onRequestLogout,
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const dropdownRef = useRef(null);
  const langRef = useRef(null);
  const navigate = useNavigate();

  const {
    profile,
    primaryPhoto,
    unreadNotificationsCount,
    globalSearchQuery,
    setGlobalSearchQuery,
  } = useDater();
  const { isDark, toggleTheme } = useTheme();
  const { language, setLanguage, languages, t } = useLanguage();
  const activeLang = languages.find((l) => l.code === language) || languages[0];
  const pd = t.panels.dater;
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
    navigate('/dater/discover');
  };

  return (
    <header className="dater-header">
      <div className="dater-header__left">
        <button
          type="button"
          className="dater-header__menu-btn"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>

        <div className="dater-header__titles">
          <div className="dater-header__breadcrumb" aria-label="Breadcrumb">
            <span>{pd.breadcrumbRoot}</span>
            <ChevronRight size={12} aria-hidden="true" />
            <span>{pageTitle}</span>
          </div>
          <h1 className="dater-header__title">{pageTitle}</h1>
        </div>
      </div>

      <div className="dater-header__right">
        {showSearch && (
          <form className="dater-header__search" onSubmit={handleSearchSubmit}>
            <Search size={15} aria-hidden="true" />
            <input
              type="search"
              value={globalSearchQuery}
              onChange={(e) => setGlobalSearchQuery(e.target.value)}
              placeholder={pd.searchPlaceholder}
              aria-label={pd.searchPlaceholder}
            />
          </form>
        )}

        <div className="dater-header__profile-wrap" ref={langRef}>
          <button
            type="button"
            className="dater-header__icon-btn"
            style={{ width: 'auto', paddingInline: '0.65rem', gap: '0.3rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 600 }}
            onClick={() => setLangMenuOpen((prev) => !prev)}
            aria-expanded={langMenuOpen}
            aria-label="Select language"
            title="Select language"
          >
            <Globe size={15} />
            <span>{activeLang.shortLabel}</span>
          </button>

          {langMenuOpen && (
            <div className="dater-header__dropdown" style={{ width: '165px' }} role="menu">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  className="dater-header__dropdown-item"
                  onClick={() => {
                    setLanguage(lang.code);
                    setLangMenuOpen(false);
                  }}
                >
                  <span style={{ flex: 1 }}>{lang.nativeLabel}</span>
                  {lang.code === language && <Check size={14} style={{ color: 'var(--color-champagne-gold)' }} />}
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          className="dater-header__icon-btn"
          onClick={toggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDark ? <Sun size={17} /> : <Moon size={17} />}
        </button>

        <Link
          to="/dater/notifications"
          className="dater-header__icon-btn"
          aria-label={`Notifications (${unreadNotificationsCount} unread)`}
          title="Notifications"
        >
          <Bell size={17} />
          {unreadNotificationsCount > 0 && (
            <span className="dater-header__notif-badge">{unreadNotificationsCount}</span>
          )}
        </Link>

        <div className="dater-header__profile-wrap" ref={dropdownRef}>
          <button
            type="button"
            className="dater-header__profile-btn"
            onClick={() => setDropdownOpen((prev) => !prev)}
            aria-expanded={dropdownOpen}
            aria-label="Account menu"
          >
            <img
              src={primaryPhoto}
              alt={`${profile.firstName} ${profile.lastName}`}
              className="dater-header__avatar"
            />
            <span className="dater-header__user-name">
              {profile.firstName} {profile.lastName}
            </span>
            <ChevronDown size={14} aria-hidden="true" />
          </button>

          {dropdownOpen && (
            <div className="dater-header__dropdown" role="menu">
              <div className="dater-header__dropdown-head">
                <strong>
                  {profile.firstName} {profile.lastName}
                </strong>
                <span>{pd.roleSubtitle}</span>
              </div>

              <Link
                to="/dater/profile"
                className="dater-header__dropdown-item"
                onClick={() => setDropdownOpen(false)}
              >
                <User size={15} />
                <span>{pd.nav.profile}</span>
              </Link>
              <Link
                to="/dater/preferences"
                className="dater-header__dropdown-item"
                onClick={() => setDropdownOpen(false)}
              >
                <SlidersHorizontal size={15} />
                <span>{pd.nav.preferences}</span>
              </Link>
              <Link
                to="/dater/settings"
                className="dater-header__dropdown-item"
                onClick={() => setDropdownOpen(false)}
              >
                <Settings size={15} />
                <span>{pc.settings}</span>
              </Link>
              <Link
                to="/"
                className="dater-header__dropdown-item"
                onClick={() => setDropdownOpen(false)}
              >
                <ExternalLink size={15} />
                <span>{pc.publicWebsite}</span>
              </Link>
              <button
                type="button"
                className="dater-header__dropdown-item dater-header__dropdown-item--danger"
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
