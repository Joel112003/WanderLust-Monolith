/**
 * api/messagesApi.js
 * All /messages API calls.
 */
import apiClient from '../services/apiClient';

const BASE = '/messages';

export const messagesApi = {
  /** POST /messages — send a message */
  send: (data) => apiClient.post(BASE, data),

  /** GET /messages/listing/:listingId — get messages for a listing */
  getByListing: (listingId) => apiClient.get(`${BASE}/listing/${listingId}`),

  /** GET /messages/conversations — all conversations */
  getConversations: () => apiClient.get(`${BASE}/conversations`),

  /** GET /messages/unread/count — unread message count */
  getUnreadCount: () => apiClient.get(`${BASE}/unread/count`),

  /** GET /messages/unread — recent unread messages */
  getUnread: (limit = 5) => apiClient.get(`${BASE}/unread`, { params: { limit } }),

  /** PUT /messages/:id/read — mark single message read */
  markRead: (messageId) => apiClient.put(`${BASE}/${messageId}/read`),

  /** PUT /messages/conversation/:senderId/read — mark conversation read */
  markConversationRead: (senderId) => apiClient.put(`${BASE}/conversation/${senderId}/read`),

  /** POST /messages/mark-read — bulk mark read */
  markBulkRead: (data) => apiClient.post(`${BASE}/mark-read`, data),

  /** DELETE /messages/:id */
  remove: (messageId) => apiClient.delete(`${BASE}/${messageId}`),
};

export default messagesApi;
