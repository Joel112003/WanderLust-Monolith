import apiClient from '../services/apiClient';

export const authApi = {
  signup:        (data) => apiClient.post('/auth/signup', data),
  login:         (data) => apiClient.post('/auth/login', data),
  logout:        ()     => apiClient.post('/auth/logout'),
  getMe:         ()     => apiClient.get('/auth/profile'),
  updateProfile: (data) => apiClient.put('/auth/profile-update', data),
  getHost:       (id)   => apiClient.get(`/auth/host/${id}`),
  googleAuth:    ()     => apiClient.get('/auth/google'),
};
