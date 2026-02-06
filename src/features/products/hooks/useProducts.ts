/**
 * Products hook for managing product state and operations.
 */
import { useCallback, useEffect } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@/store/store';
import {
  selectProducts,
  selectFilteredProducts,
  selectProductFilters,
  selectProductsLoading,
  selectFeaturedProducts,
} from '@/store/selectors';
import { getMockProducts } from '../services/productApi';
import type { Product, ProductFilters } from '@/types/models.types';

export interface UseProductsReturn {
  /** All products */
  products: Product[];
  /** Filtered/sorted products */
  filteredProducts: Product[];
  /** Featured products */
  featuredProducts: Product[];
  /** Current filters */
  filters: ProductFilters;
  /** Loading state */
  isLoading: boolean;
  /** Error message */
  error: string | null;
  /** Fetch products */
  fetchProducts: () => Promise<void>;
  /** Update filters */
  setFilters: (filters: Partial<ProductFilters>) => void;
  /** Reset filters to defaults */
  resetFilters: () => void;
  /** Select a product */
  selectProduct: (product: Product | null) => void;
}

/**
 * Hook for product catalog operations.
 *
 * @example
 * const { products, filters, setFilters, isLoading } = useProducts();
 */
export function useProducts(): UseProductsReturn {
  const products = useStore(selectProducts);
  const filteredProducts = useStore(useShallow(selectFilteredProducts));
  const featuredProducts = useStore(selectFeaturedProducts);
  const filters = useStore(selectProductFilters);
  const isLoading = useStore(selectProductsLoading);
  const error = useStore((s) => s.error);

  const setFilters = useStore((s) => s.setFilters);
  const resetFilters = useStore((s) => s.resetFilters);
  const selectProduct = useStore((s) => s.selectProduct);

  const fetchProducts = useCallback(async () => {
    const { setLoading, setError, setProducts, setFeaturedProducts } =
      useStore.getState();
    setLoading(true);
    setError(null);

    try {
      // Use mock data for now - replace with API call
      const mockProducts = getMockProducts();
      setProducts(mockProducts);
      setFeaturedProducts(mockProducts.slice(0, 4));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch products on mount if empty
  useEffect(() => {
    if (products.length === 0) {
      fetchProducts();
    }
  }, [products.length, fetchProducts]);

  return {
    products,
    filteredProducts,
    featuredProducts,
    filters,
    isLoading,
    error,
    fetchProducts,
    setFilters,
    resetFilters,
    selectProduct,
  };
}

export interface UseProductDetailReturn {
  /** Selected product */
  product: Product | null;
  /** Loading state */
  isLoading: boolean;
  /** Error message */
  error: string | null;
  /** Fetch product by ID */
  fetchProduct: (productId: string) => Promise<void>;
}

/**
 * Hook for single product detail.
 */
export function useProductDetail(productId?: string): UseProductDetailReturn {
  const product = useStore((s) => s.selectedProduct);
  const products = useStore(selectProducts);
  const isLoading = useStore(selectProductsLoading);
  const error = useStore((s) => s.error);

  const fetchProduct = useCallback(
    async (id: string) => {
      const { setLoading, setError, selectProduct } = useStore.getState();
      setLoading(true);
      setError(null);

      try {
        // First check if product is already loaded
        const existingProduct = products.find((p) => p.id === id);
        if (existingProduct) {
          selectProduct(existingProduct);
        } else {
          // Use mock data - replace with API call
          const mockProducts = getMockProducts();
          const foundProduct = mockProducts.find((p) => p.id === id);
          if (foundProduct) {
            selectProduct(foundProduct);
          } else {
            setError('Product not found');
          }
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch product');
      } finally {
        setLoading(false);
      }
    },
    [products]
  );

  // Fetch on mount if productId provided
  useEffect(() => {
    if (productId && (!product || product.id !== productId)) {
      fetchProduct(productId);
    }
  }, [productId, product, fetchProduct]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      useStore.getState().selectProduct(null);
    };
  }, []);

  return {
    product,
    isLoading,
    error,
    fetchProduct,
  };
}
