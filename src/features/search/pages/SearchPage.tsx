/**
 * Search page component.
 */
import { useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '@/components/templates/MainLayout';
import { SearchInput } from '@/components/molecules/SearchInput';
import { ProductGrid } from '@/components/organisms/ProductGrid';
import { LoadingScreen } from '@/components/feedback/LoadingScreen';
import { EmptyState } from '@/components/feedback/EmptyState';
import { Text } from '@/components/atoms/Text';
import { useSearch } from '../hooks/useSearch';
import { useProducts } from '@/features/products/hooks/useProducts';
import { useStore } from '@/store/store';
import { routeHelpers } from '@/constants/routes';
import type { Product } from '@/types/models.types';
import styles from './SearchPage.module.css';

export function SearchPage() {
  const navigate = useNavigate();
  const { query, setQuery, results, isLoading, hasSearched } = useSearch();
  const { fetchProducts } = useProducts();
  // Ensure products are loaded for search
  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleProductPress = useCallback(
    (product: Product) => {
      navigate(routeHelpers.productDetail(product.id));
    },
    [navigate]
  );

  const handleAddToCart = useCallback(
    (product: Product) => {
      useStore.getState().addToCart(product, 1);
      useStore.getState().addToast({
        type: 'success',
        message: `${product.name} added to cart`,
      });
    },
    []
  );

  return (
    <MainLayout headerProps={{ title: 'Search' }}>
      <div className={styles.container}>
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search products..."
          loading={isLoading}
          autoFocus
        />

        {isLoading && (
          <div className={styles.loadingWrapper}>
            <LoadingScreen message="Searching..." />
          </div>
        )}

        {!isLoading && hasSearched && results.length === 0 && (
          <EmptyState
            icon="search"
            title="No results found"
            description={`No products match "${query}"`}
          />
        )}

        {!isLoading && results.length > 0 && (
          <>
            <Text variant="bodySmall" color="secondary" className={styles.resultCount}>
              {results.length} {results.length === 1 ? 'result' : 'results'} for "{query}"
            </Text>
            <ProductGrid
              products={results}
              onProductPress={handleProductPress}
              onAddToCart={handleAddToCart}
            />
          </>
        )}

        {!hasSearched && !isLoading && (
          <div className={styles.prompt}>
            <Text variant="body" color="secondary" align="center">
              Start typing to search products
            </Text>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
