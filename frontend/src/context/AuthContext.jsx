import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getUserByUsername, logout as apiLogout } from '../api/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);         // { id, username, email, createdAt }
  const [loading, setLoading] = useState(true);   // checking session on page load

  // Restore session from localStorage (username persisted across refreshes)
  useEffect(() => {
    const savedUsername = localStorage.getItem('blog_username');
    if (savedUsername) {
      getUserByUsername(savedUsername)
        .then(res => setUser(res.data))
        .catch(() => {
          localStorage.removeItem('blog_username');
          setUser(null);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const loginUser = useCallback((username) => {
    localStorage.setItem('blog_username', username);
    return getUserByUsername(username).then(res => {
      setUser(res.data);
      return res.data;
    });
  }, []);

  const logoutUser = useCallback(async () => {
    try { await apiLogout(); } catch {}
    localStorage.removeItem('blog_username');
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, loginUser, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
