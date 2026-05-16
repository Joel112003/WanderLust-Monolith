/**
 * api/notificationsApi.js
 * All /notifications API calls.
 */
import apiClient from '../services/apiClient';

const BASE = '/notifications';

export const notificationsApi = {
  /** GET /notifications */
  getAll: () => apiClient.get(BASE),

  /** PUT /notifications/:id/read */
  markRead: (id) => apiClient.put(`${BASE}/${id}/read`, {}),

  /** PUT /notifications/mark-all-read */
  markAllRead: () => apiClient.put(`${BASE}/mark-all-read`, {}),
};

export default notificationsApi;
