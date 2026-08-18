import axios from 'axios';
import env from '../config/env';

// ── Helpers ──────────────────────────────────────────────────────────────────

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * Extracts a human-readable error message from any Axios error or plain Error.
 * Import this in components instead of inlining the same chain everywhere.
 */
export const extractError = (err) =>
  err?.response?.data?.message ||
  err?.response?.data?.error   ||
  err?.message                 ||
  'Something went wrong';

// ── Client ────────────────────────────────────────────────────────────────────

const apiClient = axios.create({
  baseURL: env.API_URL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
});

// Request — attach stored JWT
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error),
);

// Response — 401 redirect + exponential-backoff retry on 5xx
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const { config, response } = error;

    // 401 — clear session and redirect (skip on auth pages)
    if (response?.status === 401) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      if (!window.location.pathname.startsWith('/auth')) {
        window.location.href = '/auth/login';
      }
      return Promise.reject(error);
    }

    // Retry on 5xx / network errors — GET and HEAD only (safe + idempotent)
    config._retryCount = config._retryCount ?? 0;
    const method = (config.method || 'get').toLowerCase();
    const isIdempotent = method === 'get' || method === 'head';
    const isServerError = response?.status >= 500;
    const isNetworkError = !response && error.code !== 'ECONNABORTED';

    if (isIdempotent && (isServerError || isNetworkError) && config._retryCount < 3) {
      config._retryCount += 1;
      await sleep(Math.pow(2, config._retryCount) * 500); // 1s, 2s, 4s
      return apiClient(config);
    }

    return Promise.reject(error);
  },
);

export default apiClient;
export const getAuthToken = () => localStorage.getItem('authToken');

