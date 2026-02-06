/**
 * Application route definitions with lazy loading.
 */
import { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { LoadingScreen } from '@/components/feedback/LoadingScreen';
import { ROUTES } from '@/constants/routes';

// Lazy load feature pages for code splitting
const ProductListPage = lazy(() =>
  import('@/features/products').then((m) => ({ default: m.ProductListPage }))
);
const ProductDetailPage = lazy(() =>
  import('@/features/products').then((m) => ({ default: m.ProductDetailPage }))
);
const CartPage = lazy(() =>
  import('@/features/cart').then((m) => ({ default: m.CartPage }))
);
const SearchPage = lazy(() =>
  import('@/features/search').then((m) => ({ default: m.SearchPage }))
);
const CheckoutPage = lazy(() =>
  import('@/features/checkout').then((m) => ({ default: m.CheckoutPage }))
);
const CheckoutSuccessPage = lazy(() =>
  import('@/features/checkout').then((m) => ({ default: m.CheckoutSuccessPage }))
);
const ProfilePage = lazy(() =>
  import('@/features/user').then((m) => ({ default: m.ProfilePage }))
);

/**
 * Suspense wrapper for lazy-loaded routes.
 */
function SuspenseWrapper({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<LoadingScreen message="Loading..." />}>
      {children}
    </Suspense>
  );
}

/**
 * Application router configuration.
 */
export const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: (
      <SuspenseWrapper>
        <ProductListPage />
      </SuspenseWrapper>
    ),
  },
  {
    path: ROUTES.PRODUCTS,
    element: (
      <SuspenseWrapper>
        <ProductListPage />
      </SuspenseWrapper>
    ),
  },
  {
    path: ROUTES.PRODUCT_DETAIL,
    element: (
      <SuspenseWrapper>
        <ProductDetailPage />
      </SuspenseWrapper>
    ),
  },
  {
    path: ROUTES.CART,
    element: (
      <SuspenseWrapper>
        <CartPage />
      </SuspenseWrapper>
    ),
  },
  {
    path: ROUTES.SEARCH,
    element: (
      <SuspenseWrapper>
        <SearchPage />
      </SuspenseWrapper>
    ),
  },
  {
    path: ROUTES.CHECKOUT,
    element: (
      <SuspenseWrapper>
        <CheckoutPage />
      </SuspenseWrapper>
    ),
  },
  {
    path: ROUTES.CHECKOUT_SUCCESS,
    element: (
      <SuspenseWrapper>
        <CheckoutSuccessPage />
      </SuspenseWrapper>
    ),
  },
  {
    path: ROUTES.USER_PROFILE,
    element: (
      <SuspenseWrapper>
        <ProfilePage />
      </SuspenseWrapper>
    ),
  },
  {
    // Catch-all redirect to home
    path: '*',
    element: <Navigate to={ROUTES.HOME} replace />,
  },
]);
