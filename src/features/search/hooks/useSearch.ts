/**
 * Search hook for product search functionality.
 */
import { useState, useCallback, useEffect, useRef } from 'react';
import { useStore } from '@/store/store';
import { selectProducts } from '@/store/selectors';
import type { Product } from '@/types/models.types';

export interface UseSearchReturn {
  /** Search query */
  query: string;
  /** Set search query */
  setQuery: (query: string) => void;
  /** Search results */
  results: Product[];
  /** Loading state */
  isLoading: boolean;
  /** Whether search has been performed */
  hasSearched: boolean;
  /** Clear search */
  clearSearch: () => void;
}

/**
 * Hook for product search.
 *
 * @example
 * const { query, setQuery, results, isLoading } = useSearch();
 */
export function useSearch(debounceMs = 300): UseSearchReturn {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const products = useStore(selectProducts);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Perform search with debouncing
  useEffect(() => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    if (!query.trim()) {
      setResults([]);
      setHasSearched(false);
      return;
    }

    setIsLoading(true);

    debounceRef.current = setTimeout(() => {
      // Simple client-side search - replace with API call for production
      const searchLower = query.toLowerCase().trim();
      const filtered = products.filter(
        (product) =>
          product.name.toLowerCase().includes(searchLower) ||
          product.description.toLowerCase().includes(searchLower) ||
          product.category.name.toLowerCase().includes(searchLower) ||
          product.tags?.some((tag) => tag.toLowerCase().includes(searchLower))
      );

      setResults(filtered);
      setIsLoading(false);
      setHasSearched(true);
    }, debounceMs);

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, [query, products, debounceMs]);

  const clearSearch = useCallback(() => {
    setQuery('');
    setResults([]);
    setHasSearched(false);
  }, []);

  return {
    query,
    setQuery,
    results,
    isLoading,
    hasSearched,
    clearSearch,
  };
}
