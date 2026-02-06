/**
 * Application configuration constants.
 * Environment-aware settings for API, features, and defaults.
 */

export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || '/api',
  TIMEOUT: 30000,
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000,
} as const;

export const APP_CONFIG = {
  APP_NAME: 'Marketplace',
  VERSION: '1.0.0',
  DEFAULT_CURRENCY: 'USD',
  DEFAULT_LOCALE: 'en-US',
} as const;

export const FEATURE_FLAGS = {
  ENABLE_SEARCH: true,
  ENABLE_CHECKOUT: true,
  ENABLE_USER_PROFILE: true,
  ENABLE_HAPTIC_FEEDBACK: true,
  DEBUG_MODE: import.meta.env.DEV,
} as const;

export const STORAGE_KEYS = {
  CART: 'marketplace_cart',
  USER: 'marketplace_user',
  THEME: 'marketplace_theme',
} as const;

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
} as const;
