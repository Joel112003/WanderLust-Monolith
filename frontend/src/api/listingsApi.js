import apiClient from '../services/apiClient';

const BASE = '/listings';

export const listingsApi = {
  getAll:          (params = {})  => apiClient.get(BASE, { params }),
  getById:         (id)           => apiClient.get(`${BASE}/${id}`),
  getForEdit:      (id)           => apiClient.get(`${BASE}/${id}/edit`),
  search:          (destination)  => apiClient.get(`${BASE}/search`, { params: { destination } }),
  getMyListings:   ()             => apiClient.get(`${BASE}/user`),
  create:          (formData)     => apiClient.post(BASE, formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  update:          (id, formData) => apiClient.put(`${BASE}/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  remove:          (id)           => apiClient.delete(`${BASE}/${id}`),
  getAvailability: (id)           => apiClient.get(`${BASE}/${id}/availability`),
  toggleWishlist:  (id)           => apiClient.post(`/wishlist/${id}`),
};

