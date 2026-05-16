
export const safeGetItem = (key, fallback = null) => {
  try {
    const item = localStorage.getItem(key);
    if (item === null) return fallback;
    try {
      return JSON.parse(item);
    } catch {
      return item; // Return raw string if not valid JSON
    }
  } catch {
    return fallback;
  }
};

export const safeSetItem = (key, value) => {
  try {
    localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
};


export const safeRemoveItem = (key) => {
  try {
    localStorage.removeItem(key);
  } catch {
    // Silently ignore
  }
};


export const clearAuthStorage = () => {
  safeRemoveItem('authToken');
  safeRemoveItem('userData');
  safeRemoveItem('adminToken');
};
