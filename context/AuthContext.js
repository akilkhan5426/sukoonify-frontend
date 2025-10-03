// sukoonify/context/AuthContext.js
// FULLY UPDATED AND CORRECTED FILE

import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadToken = async () => {
      try {
        const storedToken = await AsyncStorage.getItem('userToken');
        if (storedToken) {
          setToken(storedToken);
          api.defaults.headers.Authorization = `Bearer ${storedToken}`;
          const { data } = await api.get('/users/me');
          setUser(data);
        }
      } catch (e) {
        console.error('Failed to load token from storage', e);
      } finally {
        setIsLoading(false);
      }
    };
    loadToken();
  }, []);

  const authContext = {
    user,
    token,
    isLoading,
    login: async (email, password) => {
      try {
        const { data } = await api.post('/auth/login', { email, password });
        setUser(data.user);
        setToken(data.token);
        api.defaults.headers.Authorization = `Bearer ${data.token}`;
        await AsyncStorage.setItem('userToken', data.token);
      } catch (e) {
        console.error('Login failed', e.response?.data?.message);
        throw new Error(e.response?.data?.message || 'An error occurred during login.');
      }
    },
    // --- THIS IS THE CORRECTED FUNCTION ---
    signup: async (name, email, password, role = 'student') => {
      try {
        const { data } = await api.post('/auth/signup', { name, email, password, role });
        setUser(data.user);
        setToken(data.token);
        api.defaults.headers.Authorization = `Bearer ${data.token}`;
        await AsyncStorage.setItem('userToken', data.token);
      } catch (e) {
        console.error('Signup failed', e.response?.data?.message);
        throw new Error(e.response?.data?.message || 'An error occurred during signup.');
      }
    },
    logout: async () => {
      setUser(null);
      setToken(null);
      delete api.defaults.headers.Authorization;
      await AsyncStorage.removeItem('userToken');
    },
  };

  return (
    <AuthContext.Provider value={authContext}>
      {children}
    </AuthContext.Provider>
  );
};