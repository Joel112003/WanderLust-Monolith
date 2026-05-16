/**
 * api/bookingsApi.js
 * All /bookings + /payment API calls.
 */
import apiClient from '../services/apiClient';

export const bookingsApi = {
  /** GET /bookings — user's bookings */
  getMyBookings: () => apiClient.get('/bookings'),

  /** GET /bookings/owner — owner's received bookings */
  getOwnerBookings: () => apiClient.get('/bookings/owner'),

  /** GET /bookings/:id — single booking */
  getById: (id) => apiClient.get(`/bookings/${id}`),

  /** POST /api/payment/create-order — Razorpay order creation */
  createPaymentOrder: (data) => apiClient.post('/api/payment/create-order', data),

  /** POST /api/payment/verify — Razorpay payment verification */
  verifyPayment: (data) => apiClient.post('/api/payment/verify', data),

  /** POST /bookings/:id/cancel — cancel a booking */
  cancel: (id, data) => apiClient.post(`/bookings/${id}/cancel`, data),

  /** PUT /bookings/:id/status — update booking status (owner) */
  updateStatus: (id, status) => apiClient.put(`/bookings/${id}/status`, { status }),
};

export default bookingsApi;
