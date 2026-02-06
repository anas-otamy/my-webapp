/**
 * Application route paths.
 * Centralized route definitions for consistent navigation.
 */
export const ROUTES = {
  HOME: '/',
  PRODUCTS: '/products',
  PRODUCT_DETAIL: '/products/:productId',
  CART: '/cart',
  CHECKOUT: '/checkout',
  CHECKOUT_SUCCESS: '/checkout/success',
  USER_PROFILE: '/profile',
  SEARCH: '/search',
} as const;

/**
 * Generate dynamic route paths with parameters.
 */
export const routeHelpers = {
  productDetail: (productId: string) => `/products/${productId}`,
} as const;
