import apiClient from '../services/apiClient';

export const authApi = {
  signup: (data) => apiClient.post('/users/signup', data),
  login: (data) => apiClient.post('/users/login', data),
  logout: () => apiClient.post('/users/logout'),
  getMe: () => apiClient.get('/users/me'),
  updateProfile: (data) => apiClient.put('/users/profile', data),
  getHost: (id) => apiClient.get(`/users/${id}`),
  googleAuth: () => apiClient.get('/auth/google'),
};

export default authApi;
