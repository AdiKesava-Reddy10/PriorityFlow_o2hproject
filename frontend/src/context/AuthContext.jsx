import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  // Initialize and check user session from LocalStorage
  useEffect(() => {
    const initializeAuth = async () => {
      const storedUser = localStorage.getItem('user');
      if (token && storedUser) {
        try {
          setUser(JSON.parse(storedUser));
          // Validate token by fetching latest profile
          const res = await authAPI.getProfile();
          setUser(res.data.data);
          localStorage.setItem('user', JSON.stringify(res.data.data));
        } catch (err) {
          console.error('Session validation failed, logging out:', err);
          logout();
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, [token]);

  // Login handler
  const login = async (email, password) => {
    try {
      const res = await authAPI.login({ email, password });
      const { user: loggedUser, token: authToken } = res.data.data;
      
      localStorage.setItem('token', authToken);
      localStorage.setItem('user', JSON.stringify(loggedUser));
      
      setToken(authToken);
      setUser(loggedUser);
      return loggedUser;
    } catch (err) {
      throw err.message || 'Login failed';
    }
  };

  // Register handler
  const register = async (username, email, password, role) => {
    try {
      const res = await authAPI.register({ username, email, password, role });
      const { user: loggedUser, token: authToken } = res.data.data;
      
      localStorage.setItem('token', authToken);
      localStorage.setItem('user', JSON.stringify(loggedUser));
      
      setToken(authToken);
      setUser(loggedUser);
      return loggedUser;
    } catch (err) {
      throw err.errors ? err.errors : (err.message || 'Registration failed');
    }
  };

  // Logout handler
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  // Update profile details
  const updateProfile = async (username, email) => {
    try {
      const res = await authAPI.updateProfile({ username, email });
      const updatedUser = res.data.data;
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
      return updatedUser;
    } catch (err) {
      throw err.message || 'Profile update failed';
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
