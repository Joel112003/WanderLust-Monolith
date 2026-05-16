/**
 * api/listingsApi.js
 * All /listings API calls.
 * Components import from here — never call axios/fetch directly.
 */
import apiClient from '../services/apiClient';

const BASE = '/listings';

export const listingsApi = {
  /** GET /listings — all approved listings */
  getAll: () => apiClient.get(BASE),

  /** GET /listings/:id — single listing with reviews + owner */
  getById: (id) => apiClient.get(`${BASE}/${id}`),

  /** GET /listings/:id/edit — listing data for edit form */
  getForEdit: (id) => apiClient.get(`${BASE}/${id}/edit`),

  /** GET /listings/search?destination=x */
  search: (destination) => apiClient.get(`${BASE}/search`, { params: { destination } }),

  /** GET /listings/user — current user's listings */
  getMyListings: () => apiClient.get(`${BASE}/user`),

  /** POST /listings — create new listing (multipart/form-data) */
  create: (formData) =>
    apiClient.post(BASE, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),

  /** PUT /listings/:id — update listing */
  update: (id, formData) =>
    apiClient.put(`${BASE}/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),

  /** DELETE /listings/:id */
  remove: (id) => apiClient.delete(`${BASE}/${id}`),

  /** GET /listings/:id/availability */
  getAvailability: (id) => apiClient.get(`${BASE}/${id}/availability`),

  /** POST /listings/:id/wishlist — toggle wishlist */
  toggleWishlist: (id) => apiClient.post(`/wishlist/${id}`),
};

export default listingsApi;
