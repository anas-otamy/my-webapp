/**
 * Product list page component.
 * Displays the product catalog with filtering.
 */
import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '@/components/templates/MainLayout';
import { ProductGrid } from '@/components/organisms/ProductGrid';
import { LoadingScreen } from '@/components/feedback/LoadingScreen';
import { ErrorScreen } from '@/components/feedback/ErrorScreen';
import { EmptyState } from '@/components/feedback/EmptyState';
import { useProducts } from '../hooks/useProducts';
import { useStore } from '@/store/store';
import { routeHelpers } from '@/constants/routes';
import type { Product } from '@/types/models.types';
import styles from './ProductListPage.module.css';

export function ProductListPage() {
  const navigate = useNavigate();
  const { filteredProducts, isLoading, error, fetchProducts } = useProducts();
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

  if (isLoading && filteredProducts.length === 0) {
    return (
      <MainLayout headerProps={{ title: 'Products' }}>
        <LoadingScreen message="Loading products..." />
      </MainLayout>
    );
  }

  if (error) {
    return (
      <MainLayout headerProps={{ title: 'Products' }}>
        <ErrorScreen
          title="Failed to load products"
          message={error}
          onRetry={fetchProducts}
        />
      </MainLayout>
    );
  }

  if (filteredProducts.length === 0) {
    return (
      <MainLayout headerProps={{ title: 'Products' }}>
        <EmptyState
          icon="search"
          title="No products found"
          description="Try adjusting your filters or search terms."
        />
      </MainLayout>
    );
  }

  return (
    <MainLayout headerProps={{ title: 'Products' }}>
      <div className={styles.container}>
        <ProductGrid
          products={filteredProducts}
          onProductPress={handleProductPress}
          onAddToCart={handleAddToCart}
        />
      </div>
    </MainLayout>
  );
}
