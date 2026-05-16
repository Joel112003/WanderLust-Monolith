
import apiClient, { getAuthToken } from '../../services/apiClient';

export { getAuthToken };

export const authHeaders = () => {
  const token = getAuthToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export default apiClient;
