// Legacy compatibility shim — all auth logic has moved to context/AuthContext.jsx
// This file re-exports everything so older import paths don't break.
export { AuthContext, AuthProvider, useAuth } from './context/AuthContext';
