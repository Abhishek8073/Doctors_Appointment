/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useMemo, useState } from 'react';

const storedToken = localStorage.getItem('authToken');
const storedUser = localStorage.getItem('user');

let initialUser = null;

if (storedToken && storedUser) {
  try {
    initialUser = JSON.parse(storedUser);
  } catch (error) {
    console.error('Failed to restore auth:', error);
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  }
}

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(initialUser);
  const isAuthenticated = Boolean(user && localStorage.getItem('authToken'));

  const login = (userData, token) => {
    localStorage.setItem('authToken', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    setUser(null);
  };

  const register = (userData, token) => {
    localStorage.setItem('authToken', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  const value = useMemo(
    () => ({
      user,
      loading: false,
      isAuthenticated,
      login,
      logout,
      register,
    }),
    [isAuthenticated, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }

  return context;
}
