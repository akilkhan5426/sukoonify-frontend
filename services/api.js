// sukoonify/services/api.js
// FULLY UPDATED FILE

import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// --- THIS IS THE FIX ---
// Replace 'localhost' with your computer's actual IP address
// Make sure your phone and computer are on the same Wi-Fi network.
const API_URL = 'http://10.180.47.68:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to add the token to every request
api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('userToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;