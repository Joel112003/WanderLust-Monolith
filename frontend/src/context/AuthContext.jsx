import { createContext, useState, useEffect, useCallback, useContext } from "react";
import apiClient from "../services/apiClient";
import { safeGetItem, safeSetItem, safeRemoveItem, parseJWT, clearAuthStorage } from "../utils/storage";

export const AuthContext = createContext(null);

/** Drop-in hook replacement for useContext(AuthContext) */
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
};

const extractError = (err) =>
  err?.response?.data?.message ||
  err?.response?.data?.error  ||
  err?.message                ||
  "Something went wrong";

export const AuthProvider = ({ children }) => {
  const [user,            setUser]            = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading,       setIsLoading]       = useState(true);
  const [token,           setToken]           = useState(null);
  const [error,           setError]           = useState(null);

  // ── On mount: restore session from storage ─────────────────────────────────
  useEffect(() => {
    try {
      const saved = safeGetItem("authToken");
      if (!saved) return;

      const payload = parseJWT(saved);
      if (!payload || (payload.exp && payload.exp * 1000 < Date.now())) {
        clearAuthStorage();
        return;
      }

      setToken(saved);
      apiClient.defaults.headers.common["Authorization"] = `Bearer ${saved}`;

      const savedUser = safeGetItem("user");
      if (savedUser) {
        setUser(savedUser);
        setIsAuthenticated(true);
      }
    } catch (err) {
      console.error("[Auth] Session restore failed:", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // ── Helpers ─────────────────────────────────────────────────────────────────
  const persistSession = useCallback((authToken, userData) => {
    safeSetItem("authToken", authToken);
    safeSetItem("user", userData);
    apiClient.defaults.headers.common["Authorization"] = `Bearer ${authToken}`;
    setToken(authToken);
    setUser(userData);
    setIsAuthenticated(true);
  }, []);

  const clearSession = useCallback(() => {
    clearAuthStorage();
    delete apiClient.defaults.headers.common["Authorization"];
    setToken(null);
    setUser(null);
    setIsAuthenticated(false);
    setError(null);
  }, []);

  // ── Auth actions ─────────────────────────────────────────────────────────────
  const login = useCallback(async (email, password) => {
    setError(null);
    setIsLoading(true);
    try {
      const { data } = await apiClient.post("/auth/login", { email, password });
      const { token: authToken, user: userData } = data;
      if (!authToken) throw new Error("No token received");
      persistSession(authToken, userData);
      return { success: true, user: userData };
    } catch (err) {
      const msg = extractError(err);
      setError(msg);
      return { success: false, error: msg };
    } finally {
      setIsLoading(false);
    }
  }, [persistSession]);

  const register = useCallback(async (userData) => {
    setError(null);
    setIsLoading(true);
    try {
      const { data } = await apiClient.post("/auth/signup", userData);
      const { token: authToken, user: responseUser } = data;
      if (!authToken) throw new Error("No token received");
      persistSession(authToken, responseUser);
      return { success: true, user: responseUser };
    } catch (err) {
      const msg = extractError(err);
      setError(msg);
      return { success: false, error: msg };
    } finally {
      setIsLoading(false);
    }
  }, [persistSession]);

  const logout = useCallback(async () => {
    try {
      if (token) await apiClient.post("/auth/logout");
    } catch {
      // Logout API failure is non-critical — always clear local session
    } finally {
      clearSession();
    }
  }, [token, clearSession]);

  const fetchUserProfile = useCallback(async () => {
    try {
      const { data } = await apiClient.get("/auth/profile");
      const userData = data.user || data.data || data;
      setUser(userData);
      safeSetItem("user", userData);
      setIsAuthenticated(true);
      return userData;
    } catch (err) {
      console.error("[Auth] Profile fetch failed:", err.message);
      throw err;
    }
  }, []);

  const checkAuth = useCallback(async () => {
    if (!token) { setIsAuthenticated(false); return false; }
    try {
      await fetchUserProfile();
      return true;
    } catch {
      setIsAuthenticated(false);
      return false;
    }
  }, [token, fetchUserProfile]);

  const value = {
    user,
    token,
    isAuthenticated,
    isLoading,
    error,
    login,
    register,
    logout,
    checkAuth,
    fetchUserProfile,
    setError,
    clearError: () => setError(null),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
