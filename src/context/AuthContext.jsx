import { createContext, useCallback, useContext, useState } from 'react';
import {
  USER_ROLES,
  getDefaultRouteForRole,
  mockLogin,
  mockRegister,
  updateRegisteredUserRecord,
} from '../services/mockAuthService';

const AuthContext = createContext(null);
const SESSION_KEY = 'gmm_front_dater_session';

function loadDemoSession() {
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.email || !Object.values(USER_ROLES).includes(parsed.role)) return null;
    return { ...parsed, isDemo: true };
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadDemoSession);

  const persistSession = useCallback((nextUser) => {
    setUser(nextUser);
    try {
      if (nextUser) {
        window.localStorage.setItem(SESSION_KEY, JSON.stringify(nextUser));
      } else {
        window.localStorage.removeItem(SESSION_KEY);
      }
    } catch {
      // Ignore storage quota issues
    }
  }, []);

  const register = async (values) => {
    const session = await mockRegister(values);
    persistSession(session);
    return session;
  };

  const login = async (credentials) => {
    const session = await mockLogin({
      email: credentials?.email,
      password: credentials?.password,
      quickDemo: false,
    });
    persistSession(session);
    return session;
  };

  const loginWithDemoRole = async (role = USER_ROLES.DATER) => {
    const session = await mockLogin({ role, quickDemo: true });
    persistSession(session);
    return session;
  };

  const logout = () => {
    persistSession(null);
  };

  const updateSessionUser = useCallback(
    async (updates = {}, persistRecord = true) => {
      if (!user) return null;
      const updated = { ...user, ...updates };
      if (persistRecord) {
        updateRegisteredUserRecord(user.email, updates);
      }
      persistSession(updated);
      return updated;
    },
    [user, persistSession]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        authLoading: false,
        isAuthenticated: Boolean(user),
        register,
        login,
        loginWithDemoRole,
        logout,
        updateSessionUser,
        updateCurrentUser: updateSessionUser,
        getDefaultRouteForRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return ctx;
}
