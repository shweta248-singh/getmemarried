import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Menu,
  X,
  LogOut,
  User,
  Sun,
  Moon,
  Globe,
  ChevronDown,
  ChevronRight,
  Check,
  Home,
  HeartHandshake,
  Sparkles,
  ShieldCheck,
  Mail,
} from 'lucide-react';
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
    { label: t.nav.home, to: '/', icon: Home },
    { label: t.nav.about, to: '/about', icon: HeartHandshake },
    { label: t.nav.services, to: '/#services', icon: Sparkles },
    { label: 'Guardian Team', to: '/join-guardian-team', icon: ShieldCheck },
    { label: t.nav.contact, to: '/contact', icon: Mail },
  ];

  const isHomePage = location.pathname === '/';
  const useLightHeader = isHomePage && !isScrolled && !mobileOpen;
  const activeLangObj = languages.find((l) => l.code === language) || languages[0];

  useEffect(() => {
    setMobileOpen(false);
    setLangMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (mobileOpen) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }
    return () => {
      document.documentElement.style.overflow = '';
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
      if (e.key === 'Escape') {
        setLangMenuOpen(false);
        setMobileOpen(false);
      }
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
    <>
      <header
        className={`navbar ${useLightHeader ? 'navbar--transparent' : 'navbar--solid'} ${
          isScrolled ? 'navbar--scrolled' : ''
        } ${mobileOpen ? 'navbar--drawer-open' : ''}`}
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
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="navbar__drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              className="navbar__drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="navbar__drawer-inner">
                <span className="navbar__drawer-section-label">Navigation</span>
                <ul className="navbar__drawer-list">
                  {navLinks.map((item) => {
                    const NavIcon = item.icon;
                    const active = isLinkActive(item.to);
                    return (
                      <li key={item.to}>
                        <Link
                          to={item.to}
                          onClick={(e) => handleNavClick(e, item.to)}
                          className={`navbar__drawer-link ${
                            active ? 'navbar__drawer-link--active' : ''
                          }`}
                        >
                          <span className="navbar__drawer-link-left">
                            <span className="navbar__drawer-link-icon" aria-hidden="true">
                              <NavIcon size={17} />
                            </span>
                            <span>{item.label}</span>
                          </span>
                          <ChevronRight size={16} className="navbar__drawer-chevron" aria-hidden="true" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <div className="navbar__drawer-card">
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

                  <div className="navbar__drawer-theme-row">
                    <div>
                      <span className="navbar__drawer-prefs-label" style={{ display: 'block' }}>
                        Appearance
                      </span>
                      <span className="navbar__drawer-theme-status">
                        {isDark ? 'Dark Theme Active' : 'Light Ivory Active'}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="navbar__drawer-theme-pill"
                      onClick={toggleTheme}
                    >
                      {isDark ? <Sun size={15} /> : <Moon size={15} />}
                      <span>{isDark ? 'Light' : 'Dark'}</span>
                    </button>
                  </div>
                </div>

                <div className="navbar__drawer-actions">
                  {user ? (
                    <>
                      <div className="navbar__drawer-user">
                        <strong>
                          {user.firstName} {user.lastName}
                        </strong>
                        <span>
                          {user.role}
                          {user.isDemo ? ` ${t.nav.previewSuffix}` : ''}
                        </span>
                      </div>
                      <Button
                        to={getDefaultRouteForRole(user.role)}
                        variant="gold"
                        fullWidth
                        onClick={() => setMobileOpen(false)}
                      >
                        Open {user.role} Portal
                      </Button>
                      <Button
                        variant="outline"
                        fullWidth
                        onClick={() => {
                          setMobileOpen(false);
                          logout();
                        }}
                        icon={LogOut}
                      >
                        {t.nav.signOut}
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button
                        to="/login"
                        variant="outline"
                        fullWidth
                        onClick={() => setMobileOpen(false)}
                      >
                        {t.nav.login}
                      </Button>
                      <Button
                        to="/register"
                        variant="gold"
                        fullWidth
                        onClick={() => setMobileOpen(false)}
                      >
                        {t.nav.getStarted}
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
