
import apiClient from '../services/apiClient';

export const reviewsApi = {
  create: (listingId, data) => apiClient.post(`/listings/${listingId}/reviews`, data),

  remove: (listingId, reviewId) =>
    apiClient.delete(`/listings/${listingId}/reviews/${reviewId}`),
};

export default reviewsApi;
