import apiClient from '../services/apiClient';

export const usersApi = {
  getMe: () => apiClient.get('/users/me'),
  updateProfile: (data) => apiClient.put('/users/profile', data),
  getHost: (id) => apiClient.get(`/users/${id}`),
  getWishlist: () => apiClient.get('/wishlist'),
  toggleWishlist: (listingId) => apiClient.post(`/wishlist/${listingId}`),
  getTrustScore: () => apiClient.get('/trust/score'),
  report: (data) => apiClient.post('/reports', data),
};

export default usersApi;
