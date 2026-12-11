import { ShieldAlert, ArrowRight, LogIn, Lock } from 'lucide-react';
import { Navigate, useLocation } from 'react-router-dom';
import Button from '../ui/Button';
import { useAuth } from '../../context/AuthContext';
import { getDefaultRouteForRole, isRoleAuthorized } from '../../services/mockAuthService';

/**
 * Standalone Frontend Dater Route Guard.
 */
export default function RoleGuard({ allowedRoles = [], children }) {
  const { user, logout } = useAuth();
  const location = useLocation();

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: location.pathname,
          requiredRoles: allowedRoles,
        }}
      />
    );
  }

  if (!isRoleAuthorized(user, allowedRoles)) {
    const authorizedHome = getDefaultRouteForRole(user.role);
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem 1.25rem',
          backgroundColor: 'var(--bg-page, #F7F3ED)',
        }}
      >
        <div
          style={{
            maxWidth: '540px',
            width: '100%',
            backgroundColor: 'var(--bg-surface, #FFFFFF)',
            border: '1px solid rgba(184, 137, 85, 0.35)',
            borderRadius: '18px',
            padding: '2.25rem 2rem',
            boxShadow: '0 22px 48px rgba(23, 44, 41, 0.12)',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              width: '56px',
              height: '56px',
              margin: '0 auto 1.15rem',
              borderRadius: '50%',
              backgroundColor: 'rgba(184, 137, 85, 0.14)',
              color: '#B88955',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ShieldAlert size={28} />
          </div>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: '#B88955',
              marginBottom: '0.5rem',
            }}
          >
            <Lock size={13} /> Role Access Check
          </span>
          <h1 style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-subheading)', fontWeight: 600, marginBottom: '0.65rem' }}>
            {allowedRoles.join(' / ') || 'Authorized'} Access Required
          </h1>
          <p style={{ fontSize: 'var(--text-body-sm)', color: 'var(--text-secondary)', marginBottom: '1.35rem', lineHeight: 'var(--lh-body)' }}>
            Your current preview session is <strong>{user.role}</strong>. Open your own portal
            or switch roles from the Login screen.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
            {authorizedHome !== '/login' && (
              <Button to={authorizedHome} variant="gold" icon={ArrowRight}>
                Open {user.role} Dashboard
              </Button>
            )}
            <Button to="/login" variant="primary" icon={LogIn} onClick={() => logout()}>
              Sign In
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return children;
}
