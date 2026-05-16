/**
 * api/index.js
 * Single barrel export for all API modules.
 *
 * Usage:
 *   import { listingsApi, messagesApi } from '../api';
 *   const { data } = await listingsApi.getAll();
 */
export { listingsApi }      from './listingsApi';
export { authApi }          from './authApi';
export { bookingsApi }      from './bookingsApi';
export { messagesApi }      from './messagesApi';
export { notificationsApi } from './notificationsApi';
export { reviewsApi }       from './reviewsApi';
export { usersApi }         from './usersApi';
