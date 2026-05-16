/**
 * api/usersApi.js
 * User-related API calls (profile, wishlist, trust).
 */
import apiClient from '../services/apiClient';

export const usersApi = {
  /** GET /users/me */
  getMe: () => apiClient.get('/users/me'),

  /** PUT /users/profile */
  updateProfile: (data) => apiClient.put('/users/profile', data),

  /** GET /users/:id */
  getHost: (id) => apiClient.get(`/users/${id}`),

  /** GET /wishlist */
  getWishlist: () => apiClient.get('/wishlist'),

  /** POST /wishlist/:listingId */
  toggleWishlist: (listingId) => apiClient.post(`/wishlist/${listingId}`),

  /** GET /trust/score */
  getTrustScore: () => apiClient.get('/trust/score'),

  /** POST /reports — report a listing */
  report: (data) => apiClient.post('/reports', data),
};

export default usersApi;
