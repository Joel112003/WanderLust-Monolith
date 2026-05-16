import apiClient from '../services/apiClient';

const BASE = '/notifications';

export const notificationsApi = {
  getAll: () => apiClient.get(BASE),
  markRead: (id) => apiClient.put(`${BASE}/${id}/read`, {}),
  markAllRead: () => apiClient.put(`${BASE}/mark-all-read`, {}),
};

export default notificationsApi;
