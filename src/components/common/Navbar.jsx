import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, User, Sun, Moon, Globe, ChevronDown, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import BrandLogo from './BrandLogo';
import Button from '../ui/Button';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { useAuth } from '../../context/AuthContext';
import { getDefaultRouteForRole } from '../../services/mockAuthService';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import './Navbar.css';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langDropdownRef = useRef(null);

  const isScrolled = useScrollPosition(40);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { language, setLanguage, languages, t } = useLanguage();

  const navLinks = [
    { label: t.nav.home, to: '/' },
    { label: t.nav.about, to: '/about' },
    { label: t.nav.services, to: '/#services' },
    { label: 'Guardian Team', to: '/join-guardian-team' },
    { label: t.nav.contact, to: '/contact' },
  ];

  const isHomePage = location.pathname === '/';
  const useLightHeader = isHomePage && !isScrolled && !mobileOpen;
  const activeLangObj = languages.find((l) => l.code === language) || languages[0];

  useEffect(() => {
    setMobileOpen(false);
    setLangMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(e.target)) {
        setLangMenuOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setLangMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleNavClick = (e, to) => {
    setMobileOpen(false);
    if (to.includes('#')) {
      const [targetPath, targetHash] = to.split('#');
      const normalizedPath = targetPath || '/';
      if (location.pathname === normalizedPath) {
        e.preventDefault();
        const el = document.getElementById(targetHash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      } else {
        e.preventDefault();
        navigate(to);
      }
    }
  };

  const isLinkActive = (to) => {
    if (to === '/') return location.pathname === '/' && !location.hash;
    if (to === '/about') return location.pathname === '/about' && !location.hash;
    if (to.includes('#')) {
      const [targetPath, targetHash] = to.split('#');
      return location.pathname === (targetPath || '/') && location.hash === `#${targetHash}`;
    }
    return location.pathname === to;
  };

  return (
    <header
      className={`navbar ${useLightHeader ? 'navbar--transparent' : 'navbar--solid'} ${
        isScrolled ? 'navbar--scrolled' : ''
      }`}
    >
      <div className="container navbar__inner">
        <BrandLogo
          variant={useLightHeader || isDark ? 'light' : 'dark'}
          onClick={() => setMobileOpen(false)}
        />

        <nav className="navbar__nav" aria-label="Primary Navigation">
          <ul className="navbar__list">
            {navLinks.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  onClick={(e) => handleNavClick(e, item.to)}
                  className={`navbar__link ${isLinkActive(item.to) ? 'navbar__link--active' : ''}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__actions">
          {/* Language Switcher */}
          <div className="navbar__lang" ref={langDropdownRef}>
            <button
              type="button"
              className="navbar__icon-pill"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              aria-expanded={langMenuOpen}
              aria-label={t.nav.languageLabel}
            >
              <Globe size={15} aria-hidden="true" />
              <span>{activeLangObj.shortLabel}</span>
              <ChevronDown size={13} aria-hidden="true" />
            </button>

            <AnimatePresence>
              {langMenuOpen && (
                <motion.div
                  className="navbar__lang-menu"
                  role="menu"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16 }}
                >
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      role="menuitemradio"
                      aria-checked={lang.code === language}
                      className={`navbar__lang-option ${
                        lang.code === language ? 'navbar__lang-option--active' : ''
                      }`}
                      onClick={() => {
                        setLanguage(lang.code);
                        setLangMenuOpen(false);
                      }}
                    >
                      <span>{lang.nativeLabel}</span>
                      <span className="navbar__lang-code">{lang.shortLabel}</span>
                      {lang.code === language && <Check size={14} aria-hidden="true" />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            className="navbar__theme-btn"
            onClick={toggleTheme}
            aria-label={isDark ? t.nav.themeToLight : t.nav.themeToDark}
            title={isDark ? t.nav.themeToLight : t.nav.themeToDark}
          >
            {isDark ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          {user ? (
            <div className="navbar__user-pill">
              <Link
                to={getDefaultRouteForRole(user.role)}
                className="navbar__user-badge"
                title={`Open ${user.role} Workspace`}
              >
                <User size={15} />
                <span>
                  {user.firstName} ({user.role}
                  {user.isDemo ? ` ${t.nav.previewSuffix}` : ''})
                </span>
              </Link>
              <Link
                to={getDefaultRouteForRole(user.role)}
                className="navbar__logout-btn"
                style={{ backgroundColor: 'var(--color-champagne-gold)' }}
              >
                <span>Dashboard</span>
              </Link>
              <button
                type="button"
                onClick={logout}
                className="navbar__logout-btn"
                title={t.nav.signOut}
              >
                <LogOut size={16} />
                <span>{t.nav.signOut}</span>
              </button>
            </div>
          ) : (
            <>
              <Button
                to="/login"
                variant={useLightHeader ? 'outline-light' : 'ghost'}
                size="sm"
              >
                {t.nav.login}
              </Button>
              <Button to="/register" variant="gold" size="sm">
                {t.nav.getStarted}
              </Button>
            </>
          )}
        </div>

        <div className="navbar__mobile-controls">
          <button
            type="button"
            className="navbar__theme-btn"
            onClick={toggleTheme}
            aria-label={isDark ? t.nav.themeToLight : t.nav.themeToDark}
          >
            {isDark ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <button
            type="button"
            className="navbar__toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="navbar__drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="container navbar__drawer-inner">
              <ul className="navbar__drawer-list">
                {navLinks.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      onClick={(e) => handleNavClick(e, item.to)}
                      className={`navbar__drawer-link ${
                        isLinkActive(item.to) ? 'navbar__drawer-link--active' : ''
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="navbar__drawer-prefs">
                <span className="navbar__drawer-prefs-label">{t.nav.languageLabel}</span>
                <div className="navbar__drawer-lang-row">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      className={`navbar__drawer-lang-chip ${
                        lang.code === language ? 'navbar__drawer-lang-chip--active' : ''
                      }`}
                      onClick={() => setLanguage(lang.code)}
                    >
                      {lang.nativeLabel}
                    </button>
                  ))}
                </div>
              </div>

              <div className="navbar__drawer-actions">
                {user ? (
                  <>
                    <div className="navbar__drawer-user">
                      {user.firstName} {user.lastName} ({user.role}
                      {user.isDemo ? ` ${t.nav.previewSuffix}` : ''})
                    </div>
                    <Button to={getDefaultRouteForRole(user.role)} variant="gold" fullWidth>
                      Open {user.role} Portal
                    </Button>
                    <Button variant="outline" fullWidth onClick={logout} icon={LogOut}>
                      {t.nav.signOut}
                    </Button>
                  </>
                ) : (
                  <>
                    <Button to="/login" variant="outline" fullWidth>
                      {t.nav.login}
                    </Button>
                    <Button to="/register" variant="gold" fullWidth>
                      {t.nav.getStarted}
                    </Button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
