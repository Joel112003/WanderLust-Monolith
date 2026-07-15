// Canonical storage utility — merged from utils/ and utilis/js/

export const safeGetItem = (key, fallback = null) => {
  try {
    const item = localStorage.getItem(key);
    if (item === null) return fallback;
    try { return JSON.parse(item); } catch { return item; }
  } catch { return fallback; }
};

export const safeSetItem = (key, value) => {
  try {
    localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
    return true;
  } catch { return false; }
};

export const safeRemoveItem = (key) => {
  try { localStorage.removeItem(key); } catch {}
};

export const parseJWT = (token) => {
  try {
    if (!token || typeof token !== 'string') return null;
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    return JSON.parse(atob(parts[1])) ?? null;
  } catch { return null; }
};

export const getCurrentUserId = () => {
  try {
    const token = safeGetItem('authToken');
    if (!token) return null;
    const payload = parseJWT(token);
    if (!payload) return null;
    if (payload.exp && payload.exp * 1000 < Date.now()) {
      clearAuthStorage();
      return null;
    }
    return payload.id || payload._id || payload.userId || null;
  } catch { return null; }
};

export const isTokenValid = () => {
  const token = safeGetItem('authToken');
  if (!token) return false;
  const payload = parseJWT(token);
  if (!payload) return false;
  if (payload.exp && payload.exp * 1000 < Date.now()) {
    clearAuthStorage();
    return false;
  }
  return true;
};

export const clearAuthStorage = () => {
  safeRemoveItem('authToken');
  safeRemoveItem('user');
  safeRemoveItem('userData');
  safeRemoveItem('adminToken');
};

