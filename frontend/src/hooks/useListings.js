/**
 * hooks/useListings.js
 * Data-fetching hook for listings.
 * Encapsulates all listing API state (loading, error, data, refetch).
 *
 * Usage:
 *   const { listings, loading, error, refetch } = useListings();
 *   const { listing, loading } = useListing(id);
 */
import { useState, useEffect, useCallback } from 'react';
import { listingsApi } from '../api';

/**
 * Fetch all approved listings
 */
export function useListings() {
  const [listings, setListings] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await listingsApi.getAll();
      setListings(data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load listings');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetch(); }, [fetch]);

  return { listings, loading, error, refetch: fetch };
}

/**
 * Fetch a single listing by ID
 * @param {string} id
 */
export function useListing(id) {
  const [listing, setListing] = useState(null);
  const [loading,  setLoading] = useState(true);
  const [error,    setError]   = useState(null);

  const fetch = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const { data } = await listingsApi.getById(id);
      setListing(data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load listing');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => { fetch(); }, [fetch]);

  return { listing, loading, error, refetch: fetch };
}

/**
 * Fetch current user's own listings
 */
export function useMyListings() {
  const [listings, setListings] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await listingsApi.getMyListings();
      setListings(data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load your listings');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetch(); }, [fetch]);

  return { listings, loading, error, refetch: fetch };
}
