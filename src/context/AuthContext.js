import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

const DEMO_USERS = [
  { id: 1, username: 'xander_dev', name: 'Xander', email: 'xander@chirp.app', avatar: '🦊', bio: 'Building the future one commit at a time 🚀', followers: 1240, following: 380, verified: true },
  { id: 2, username: 'ada_codes', name: 'Ada Okonkwo', email: 'ada@chirp.app', avatar: '👩🏾‍💻', bio: 'Software Engineer | Coffee ☕ | React lover', followers: 890, following: 210, verified: false },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('chirp_user');
    if (stored) setUser(JSON.parse(stored));
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const found = DEMO_USERS.find(u => u.email === email);
    if (found && password.length >= 6) {
      setUser(found);
      localStorage.setItem('chirp_user', JSON.stringify(found));
      return { success: true };
    }
    return { success: false, error: 'Invalid credentials. Try xander@chirp.app / password123' };
  };

  const register = (name, username, email, password) => {
    if (!name || !username || !email || password.length < 6)
      return { success: false, error: 'All fields required and password must be 6+ chars' };
    const newUser = {
      id: Date.now(), username, name, email,
      avatar: '🙂', bio: '', followers: 0, following: 0, verified: false
    };
    setUser(newUser);
    localStorage.setItem('chirp_user', JSON.stringify(newUser));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('chirp_user');
  };

  const updateProfile = (updates) => {
    const updated = { ...user, ...updates };
    setUser(updated);
    localStorage.setItem('chirp_user', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() { return useContext(AuthContext); }
