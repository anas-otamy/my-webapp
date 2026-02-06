/**
 * User slice for Zustand store.
 * Manages user profile and authentication state.
 */
import type { StateCreator } from 'zustand';
import type { User, Address } from '@/types/models.types';

export interface UserSlice {
  /** Current user or null if not authenticated */
  user: User | null;
  /** Authentication token */
  token: string | null;
  /** Whether user data is being loaded */
  isLoading: boolean;
  /** Authentication error */
  error: string | null;

  /** Actions */
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  updateUser: (updates: Partial<User>) => void;
  addAddress: (address: Address) => void;
  updateAddress: (addressId: string, updates: Partial<Address>) => void;
  removeAddress: (addressId: string) => void;
  setDefaultAddress: (addressId: string) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  logout: () => void;
}

export const createUserSlice: StateCreator<UserSlice> = (set) => ({
  user: null,
  token: null,
  isLoading: false,
  error: null,

  setUser: (user) => set({ user, error: null }),

  setToken: (token) => set({ token }),

  updateUser: (updates) =>
    set((state) => ({
      user: state.user ? { ...state.user, ...updates } : null,
    })),

  addAddress: (address) =>
    set((state) => {
      if (!state.user) return state;

      // If this is the first address or marked as default, unset other defaults
      const addresses = address.isDefault
        ? state.user.addresses.map((a) => ({ ...a, isDefault: false }))
        : state.user.addresses;

      return {
        user: {
          ...state.user,
          addresses: [...addresses, address],
        },
      };
    }),

  updateAddress: (addressId, updates) =>
    set((state) => {
      if (!state.user) return state;

      return {
        user: {
          ...state.user,
          addresses: state.user.addresses.map((a) =>
            a.id === addressId ? { ...a, ...updates } : a
          ),
        },
      };
    }),

  removeAddress: (addressId) =>
    set((state) => {
      if (!state.user) return state;

      return {
        user: {
          ...state.user,
          addresses: state.user.addresses.filter((a) => a.id !== addressId),
        },
      };
    }),

  setDefaultAddress: (addressId) =>
    set((state) => {
      if (!state.user) return state;

      return {
        user: {
          ...state.user,
          addresses: state.user.addresses.map((a) => ({
            ...a,
            isDefault: a.id === addressId,
          })),
        },
      };
    }),

  setLoading: (isLoading) => set({ isLoading }),

  setError: (error) => set({ error }),

  logout: () => set({ user: null, token: null, error: null }),
});
