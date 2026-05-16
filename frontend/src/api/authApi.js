/**
 * api/authApi.js
 * All /auth + /users (auth-related) API calls.
 */
import apiClient from '../services/apiClient';

export const authApi = {
  /** POST /users/signup */
  signup: (data) => apiClient.post('/users/signup', data),

  /** POST /users/login */
  login: (data) => apiClient.post('/users/login', data),

  /** POST /users/logout */
  logout: () => apiClient.post('/users/logout'),

  /** GET /users/me — current user profile */
  getMe: () => apiClient.get('/users/me'),

  /** PUT /users/profile — update profile */
  updateProfile: (data) => apiClient.put('/users/profile', data),

  /** GET /users/:id — host public profile */
  getHost: (id) => apiClient.get(`/users/${id}`),

  /** POST /auth/google — Google OAuth */
  googleAuth: () => apiClient.get('/auth/google'),
};

export default authApi;
