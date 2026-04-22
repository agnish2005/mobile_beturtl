import api from './api';

export const authService = {
  login: async (credentials) => {
    // Mock API call - replace with actual endpoint
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },
  
  signup: async (userData) => {
    // Mock API call - replace with actual endpoint
    const response = await api.post('/auth/signup', userData);
    return response.data;
  },
};