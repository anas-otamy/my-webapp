/**
 * UI slice for Zustand store.
 * Manages global UI state including platform info, loading states, and toasts.
 */
import type { StateCreator } from 'zustand';
import type { Platform, SafeAreaInsets } from '@/types/bridge.types';
import type { Toast } from '@/types/models.types';

export interface GlobalLoading {
  isLoading: boolean;
  message?: string;
}

export interface GlobalError {
  hasError: boolean;
  code?: string;
  message?: string;
  retryAction?: () => void;
}

export interface UISlice {
  /** Current platform */
  platform: Platform;
  /** Whether running inside Flutter WebView */
  isInWebView: boolean;
  /** Device safe area insets */
  safeAreaInsets: SafeAreaInsets;
  /** Global loading overlay state */
  globalLoading: GlobalLoading;
  /** Global error state */
  globalError: GlobalError;
  /** Active toast notifications */
  toasts: Toast[];
  /** Theme preference */
  isDarkMode: boolean;

  /** Actions */
  setPlatform: (platform: Platform) => void;
  setIsInWebView: (isInWebView: boolean) => void;
  setSafeAreaInsets: (insets: SafeAreaInsets) => void;
  setGlobalLoading: (loading: GlobalLoading) => void;
  setGlobalError: (error: GlobalError) => void;
  clearGlobalError: () => void;
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
  setDarkMode: (isDarkMode: boolean) => void;
}

let toastIdCounter = 0;

export const createUISlice: StateCreator<UISlice> = (set) => ({
  platform: 'web',
  isInWebView: false,
  safeAreaInsets: { top: 0, bottom: 0, left: 0, right: 0 },
  globalLoading: { isLoading: false },
  globalError: { hasError: false },
  toasts: [],
  isDarkMode: false,

  setPlatform: (platform) => set({ platform }),

  setIsInWebView: (isInWebView) => set({ isInWebView }),

  setSafeAreaInsets: (insets) => set({ safeAreaInsets: insets }),

  setGlobalLoading: (loading) => set({ globalLoading: loading }),

  setGlobalError: (error) => set({ globalError: error }),

  clearGlobalError: () =>
    set({ globalError: { hasError: false } }),

  addToast: (toast) => {
    const id = `toast_${++toastIdCounter}_${Date.now()}`;
    const newToast: Toast = { ...toast, id };

    set((state) => ({
      toasts: [...state.toasts, newToast],
    }));

    // Auto-remove toast after duration
    const duration = toast.duration ?? 3000;
    if (duration > 0) {
      setTimeout(() => {
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== id),
        }));
      }, duration);
    }
  },

  removeToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    })),

  setDarkMode: (isDarkMode) => set({ isDarkMode }),
});
