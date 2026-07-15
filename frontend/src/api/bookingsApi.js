import apiClient from '../services/apiClient';

export const bookingsApi = {
  getMyBookings:      ()             => apiClient.get('/bookings'),
  getOwnerBookings:   ()             => apiClient.get('/bookings/owner'),
  getById:            (id)           => apiClient.get(`/bookings/${id}`),
  createPaymentOrder: (data)         => apiClient.post('/payment/create-order', data),
  verifyPayment:      (data)         => apiClient.post('/payment/verify', data),
  cancel:             (id, data)     => apiClient.post(`/bookings/${id}/cancel`, data),
  updateStatus:       (id, status)   => apiClient.put(`/bookings/${id}/status`, { status }),
};

