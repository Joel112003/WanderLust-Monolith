/**
 * services/apiClient.js
 * Single unified axios instance for all HTTP requests.
 * Replaces both components/lib/api.js and components/lib/userApi.js.
 *
 * Features:
 * - Centralized base URL from config/env
 * - Auto-injects Authorization header from localStorage
 * - Handles 401 Unauthorized globally (clears auth + redirects)
 */
import axios from 'axios';
import env from '../config/env';

const apiClient = axios.create({
  baseURL: env.API_URL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

// ─── Request Interceptor ───────────────────────────────────────────────────
// Attach auth token from localStorage on every request
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ─── Response Interceptor ──────────────────────────────────────────────────
// Handle global 401 (session expired / invalid token)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('userData');
      // Redirect to login without importing router (avoids circular deps)
      if (!window.location.pathname.startsWith('/auth')) {
        window.location.href = '/auth/login';
      }
    }
    return Promise.reject(error);
  }
);

export default apiClient;

/**
 * Helper: extract auth token (for manual usage in sockets/non-axios calls)
 */
export const getAuthToken = () => localStorage.getItem('authToken');
