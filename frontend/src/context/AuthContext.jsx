import { createContext, useContext, useState, useCallback } from 'react';
import { authApi } from '../api/auth';

const AuthContext = createContext(null);

// ── Demo users — used as fallback when backend is offline ────────────────────
const DEMO_USERS = {
  'alice@example.com':   { password:'Demo@1234', id:1, name:'Alice Johnson',  role:'student',    avatar:'AJ' },
  'sarah@example.com':   { password:'Demo@1234', id:2, name:'Dr. Sarah Chen', role:'instructor', avatar:'SC' },
  'admin@skillforge.io': { password:'Admin@123', id:3, name:'Admin User',     role:'admin',      avatar:'AU' },
};

function demoLogin(email, password) {
  const u = DEMO_USERS[email.toLowerCase().trim()];
  if (!u)              throw new Error('No account found with that email.');
  if (u.password !== password) throw new Error('Incorrect password.');
  return { id:u.id, name:u.name, email, role:u.role, avatar:u.avatar };
}

export const AuthProvider = ({ children }) => {
  const [user,        setUser]        = useState(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError,   setAuthError]   = useState('');

  // ── Login ─────────────────────────────────────────────────────────────────
  const login = useCallback(async (email, password) => {
    setAuthLoading(true);
    setAuthError('');
    try {
      // Try real backend first
      const { data } = await authApi.login(email, password);
      localStorage.setItem('sf_token', data.accessToken);
      const userData = {
        id:     data.userId,
        name:   data.name,
        email:  data.email,
        role:   data.role.toLowerCase(),
        avatar: data.name.split(' ').map(n => n[0]).join('').slice(0,2).toUpperCase(),
      };
      localStorage.setItem('sf_user', JSON.stringify(userData));
      setUser(userData);
      return userData;
    } catch (apiErr) {
      // If this is a known demo email, always try demo credentials
      // (covers: backend offline, 404, 401 wrong password in DB, seed not run, etc.)
      const isDemoEmail = email.toLowerCase().trim() in DEMO_USERS;
      if (isDemoEmail) {
        try {
          const userData = demoLogin(email, password);
          localStorage.setItem('sf_user', JSON.stringify(userData));
          localStorage.setItem('sf_token', 'demo-token');
          setUser(userData);
          return userData;
        } catch (demoErr) {
          // Demo password wrong — show friendly message
          const msg = demoErr.message;
          setAuthError(msg);
          throw new Error(msg);
        }
      }
      // Non-demo email: show backend error
      const msg = apiErr.response?.data?.message || 'Login failed. Check your credentials.';
      setAuthError(msg);
      throw new Error(msg);
    } finally {
      setAuthLoading(false);
    }
  }, []);

  // ── Register ──────────────────────────────────────────────────────────────
  const register = useCallback(async (name, email, password, role) => {
    setAuthLoading(true);
    setAuthError('');
    try {
      const { data } = await authApi.register(name, email, password, role.toUpperCase());
      if (data.tokenType === 'pending_approval') {
        return { pending: true, role };
      }
      localStorage.setItem('sf_token', data.accessToken);
      const userData = {
        id:     data.userId,
        name:   data.name,
        email:  data.email,
        role:   data.role.toLowerCase(),
        avatar: data.name.split(' ').map(n => n[0]).join('').slice(0,2).toUpperCase(),
      };
      localStorage.setItem('sf_user', JSON.stringify(userData));
      setUser(userData);
      return userData;
    } catch (apiErr) {
      // Demo fallback for offline backend
      const isNetworkErr = !apiErr.response || apiErr.response?.status >= 500 || apiErr.response?.status === 404;
      if (isNetworkErr) {
        const avatar = name.split(' ').map(n => n[0]).join('').slice(0,2).toUpperCase();
        if (role === 'instructor') return { pending: true, role };
        const userData = { id: Date.now(), name, email, role, avatar };
        localStorage.setItem('sf_user', JSON.stringify(userData));
        localStorage.setItem('sf_token', 'demo-token');
        setUser(userData);
        return userData;
      }
      const msg = apiErr.response?.data?.message || 'Registration failed.';
      setAuthError(msg);
      throw new Error(msg);
    } finally {
      setAuthLoading(false);
    }
  }, []);

  // ── Logout ────────────────────────────────────────────────────────────────
  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('sf_token');
    localStorage.removeItem('sf_user');
  }, []);

  // ── Restore session on page reload ───────────────────────────────────────
  const restoreSession = useCallback(() => {
    try {
      const stored = localStorage.getItem('sf_user');
      const token  = localStorage.getItem('sf_token');
      if (stored && token) setUser(JSON.parse(stored));
    } catch { logout(); }
  }, [logout]);

  return (
    <AuthContext.Provider value={{ user, authLoading, authError, login, register, logout, restoreSession }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};

export default AuthContext;
