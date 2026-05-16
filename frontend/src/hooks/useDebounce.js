/**
 * hooks/useDebounce.js
 * Delays updating a value until after a specified wait time.
 * Use for search inputs, autocomplete, live filters.
 *
 * @example
 * const debouncedSearch = useDebounce(searchInput, 400);
 * useEffect(() => { fetchResults(debouncedSearch); }, [debouncedSearch]);
 */
import { useState, useEffect } from 'react';

/**
 * @param {T} value - The value to debounce
 * @param {number} delay - Delay in milliseconds (default 400ms)
 * @returns {T} debounced value
 */
export function useDebounce(value, delay = 400) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

export default useDebounce;
