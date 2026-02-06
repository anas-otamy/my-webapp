/**
 * Product slice for Zustand store.
 * Manages product catalog state including listing, filtering, and selection.
 */
import type { StateCreator } from 'zustand';
import type { Product, ProductFilters } from '@/types/models.types';

export interface ProductSlice {
  /** All products loaded */
  products: Product[];
  /** Featured/promoted products */
  featuredProducts: Product[];
  /** Currently selected product for detail view */
  selectedProduct: Product | null;
  /** Active filters */
  filters: ProductFilters;
  /** Loading state */
  isLoading: boolean;
  /** Error message if any */
  error: string | null;

  /** Actions */
  setProducts: (products: Product[]) => void;
  setFeaturedProducts: (products: Product[]) => void;
  selectProduct: (product: Product | null) => void;
  setFilters: (filters: Partial<ProductFilters>) => void;
  resetFilters: () => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
}

const defaultFilters: ProductFilters = {
  sortBy: 'popular',
  inStockOnly: false,
};

export const createProductSlice: StateCreator<ProductSlice> = (set) => ({
  products: [],
  featuredProducts: [],
  selectedProduct: null,
  filters: defaultFilters,
  isLoading: false,
  error: null,

  setProducts: (products) => set({ products }),

  setFeaturedProducts: (products) => set({ featuredProducts: products }),

  selectProduct: (product) => set({ selectedProduct: product }),

  setFilters: (filters) =>
    set((state) => ({
      filters: { ...state.filters, ...filters },
    })),

  resetFilters: () => set({ filters: defaultFilters }),

  setLoading: (isLoading) => set({ isLoading }),

  setError: (error) => set({ error }),
});
