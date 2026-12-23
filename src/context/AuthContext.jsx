import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);
const USER_STORAGE_KEY = 'pscbath_user';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(USER_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(USER_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [user]);

  const login = ({ email, name }) => {
    setUser({
      name: name || email.split('@')[0],
      email,
      role: 'Trade & Design Member',
      company: 'Studio Architecture',
      phone: '(800) 990-5539',
      notifications: true,
    });
  };

  const register = ({ name, email, company }) => {
    setUser({
      name,
      email,
      role: 'Client Account',
      company: company || 'Private Residence',
      phone: '',
      notifications: true,
    });
  };

  const updateProfile = (updates) => {
    setUser((prev) => ({
      ...(prev || {
        name: 'Guest User',
        email: '',
        role: 'Guest Member',
        company: '',
        phone: '',
        avatar: '',
        notifications: true,
      }),
      ...updates,
    }));
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        register,
        updateProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
