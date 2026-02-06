/**
 * Combined Zustand store with persistence.
 * Aggregates all slices and configures middleware.
 */
import { create } from 'zustand';
import { devtools, persist, createJSONStorage } from 'zustand/middleware';
import { createProductSlice, type ProductSlice } from './slices/productSlice';
import { createCartSlice, type CartSlice } from './slices/cartSlice';
import { createUserSlice, type UserSlice } from './slices/userSlice';
import { createUISlice, type UISlice } from './slices/uiSlice';
// Storage keys used for persistence
// import { STORAGE_KEYS } from '@/constants/config';

/** Combined store type */
export type AppStore = ProductSlice & CartSlice & UserSlice & UISlice;

/**
 * Main application store.
 * Combines all slices with persistence for cart and user data.
 */
export const useStore = create<AppStore>()(
  devtools(
    persist(
      (...args) => ({
        ...createProductSlice(...args),
        ...createCartSlice(...args),
        ...createUserSlice(...args),
        ...createUISlice(...args),
      }),
      {
        name: 'marketplace-store',
        storage: createJSONStorage(() => localStorage),
        // Only persist cart items, user data, and theme preference
        partialize: (state) => ({
          items: state.items,
          user: state.user,
          token: state.token,
          isDarkMode: state.isDarkMode,
        }),
        // Versioning for migrations
        version: 1,
        migrate: (persisted, version) => {
          if (version === 0) {
            // Migration from v0 to v1
            return persisted as AppStore;
          }
          return persisted as AppStore;
        },
      }
    ),
    {
      name: 'MarketplaceStore',
      enabled: import.meta.env.DEV,
    }
  )
);

// Re-export slice types for convenience
export type { ProductSlice } from './slices/productSlice';
export type { CartSlice } from './slices/cartSlice';
export type { UserSlice } from './slices/userSlice';
export type { UISlice } from './slices/uiSlice';
