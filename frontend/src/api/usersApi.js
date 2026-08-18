import apiClient from '../services/apiClient';

export const usersApi = {
  getMe:          ()     => apiClient.get('/auth/profile'),
  updateProfile:  (data) => apiClient.put('/auth/profile-update', data),
  getHost:        (id)   => apiClient.get(`/auth/host/${id}`),
  getWishlist:    ()     => apiClient.get('/wishlist'),
  toggleWishlist: (listingId) => apiClient.post(`/wishlist/${listingId}`),
  getTrustScore:  ()     => apiClient.get('/trust/score'),
  report:         (data) => apiClient.post('/api/reports', data),
};
