import apiClient from '../services/apiClient';

const BASE = '/messages';

export const messagesApi = {
  send: (data) => apiClient.post(BASE, data),
  getByListing: (listingId) => apiClient.get(`${BASE}/listing/${listingId}`),
  getConversations: () => apiClient.get(`${BASE}/conversations`),
  getUnreadCount: () => apiClient.get(`${BASE}/unread/count`),
  getUnread: (limit = 5) => apiClient.get(`${BASE}/unread`, { params: { limit } }),
  markRead: (messageId) => apiClient.put(`${BASE}/${messageId}/read`),
  markConversationRead: (senderId) => apiClient.put(`${BASE}/conversation/${senderId}/read`),
  markBulkRead: (data) => apiClient.post(`${BASE}/mark-read`, data),
  remove: (messageId) => apiClient.delete(`${BASE}/${messageId}`),
};

export default messagesApi;
