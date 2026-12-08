import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

// Mock credentials
const MOCK_USER = {
  name: 'Dr. Priya Ramesh',
  email: 'priya.ramesh@chennaicorp.gov.in',
  role: 'Chief Waste Management Officer',
  avatar: null,
  municipality: 'Greater Chennai Corporation',
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(sessionStorage.getItem('wm_user')) || null; } catch { return null; }
  });

  const login = async (email, password) => {
    // Mock: accept any non-empty credentials
    if (!email || !password) throw new Error('Email and password are required');
    await new Promise(r => setTimeout(r, 800)); // simulate network
    const u = { ...MOCK_USER, email };
    sessionStorage.setItem('wm_user', JSON.stringify(u));
    setUser(u);
    return u;
  };

  const logout = () => {
    sessionStorage.removeItem('wm_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
};
