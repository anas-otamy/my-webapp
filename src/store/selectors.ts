/**
 * Zustand store selectors.
 * Derived state and memoized selections for performance.
 */
import type { AppStore } from './store';
import type { Product, CartSummary } from '@/types/models.types';

/**
 * Product selectors
 */
export const selectProducts = (state: AppStore) => state.products;

export const selectFeaturedProducts = (state: AppStore) => state.featuredProducts;

export const selectSelectedProduct = (state: AppStore) => state.selectedProduct;

export const selectProductFilters = (state: AppStore) => state.filters;

export const selectProductsLoading = (state: AppStore) => state.isLoading;

/** Get filtered and sorted products */
export const selectFilteredProducts = (state: AppStore): Product[] => {
  const { products, filters } = state;

  let filtered = [...products];

  // Filter by category
  if (filters.categoryId) {
    filtered = filtered.filter((p) => p.category.id === filters.categoryId);
  }

  // Filter by price range
  if (filters.minPrice !== undefined) {
    filtered = filtered.filter((p) => p.price >= filters.minPrice!);
  }
  if (filters.maxPrice !== undefined) {
    filtered = filtered.filter((p) => p.price <= filters.maxPrice!);
  }

  // Filter by stock
  if (filters.inStockOnly) {
    filtered = filtered.filter((p) => p.inStock);
  }

  // Filter by search
  if (filters.search) {
    const searchLower = filters.search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(searchLower) ||
        p.description.toLowerCase().includes(searchLower)
    );
  }

  // Sort
  switch (filters.sortBy) {
    case 'price-asc':
      filtered.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      filtered.sort((a, b) => b.price - a.price);
      break;
    case 'newest':
      filtered.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      break;
    case 'rating':
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    case 'popular':
    default:
      // Assuming popular is the default order from API
      break;
  }

  return filtered;
};

/**
 * Cart selectors
 */
export const selectCartItems = (state: AppStore) => state.items;

export const selectCartItemCount = (state: AppStore): number => {
  return state.items.reduce((total, item) => total + item.quantity, 0);
};

export const selectCartSubtotal = (state: AppStore): number => {
  return state.items.reduce((total, item) => {
    const variantPriceModifier =
      item.selectedVariants?.reduce((mod, v) => {
        const variant = item.product.variants?.find((pv) => pv.id === v.variantId);
        const option = variant?.options.find((o) => o.id === v.optionId);
        return mod + (option?.priceModifier || 0);
      }, 0) || 0;

    const itemPrice = item.product.price + variantPriceModifier;
    return total + itemPrice * item.quantity;
  }, 0);
};

/** Get full cart summary with tax and shipping estimates */
export const selectCartSummary = (state: AppStore): CartSummary => {
  const subtotal = selectCartSubtotal(state);
  const itemCount = selectCartItemCount(state);

  // Estimate values - would come from API in production
  const shipping = subtotal > 50 ? 0 : 5.99;
  const taxRate = 0.08;
  const tax = subtotal * taxRate;
  const discount = 0;
  const total = subtotal + shipping + tax - discount;

  return {
    subtotal,
    discount,
    shipping,
    tax,
    total,
    itemCount,
  };
};

/** Check if a product is in the cart */
export const selectIsInCart =
  (productId: string) =>
  (state: AppStore): boolean => {
    return state.items.some((item) => item.product.id === productId);
  };

/**
 * User selectors
 */
export const selectUser = (state: AppStore) => state.user;

export const selectIsAuthenticated = (state: AppStore): boolean => {
  return state.user !== null && state.token !== null;
};

export const selectUserAddresses = (state: AppStore) => {
  return state.user?.addresses || [];
};

export const selectDefaultAddress = (state: AppStore) => {
  return state.user?.addresses.find((a) => a.isDefault) || null;
};

/**
 * UI selectors
 */
export const selectPlatform = (state: AppStore) => state.platform;

export const selectIsInWebView = (state: AppStore) => state.isInWebView;

export const selectSafeAreaInsets = (state: AppStore) => state.safeAreaInsets;

export const selectGlobalLoading = (state: AppStore) => state.globalLoading;

export const selectGlobalError = (state: AppStore) => state.globalError;

export const selectToasts = (state: AppStore) => state.toasts;

export const selectIsDarkMode = (state: AppStore) => state.isDarkMode;
