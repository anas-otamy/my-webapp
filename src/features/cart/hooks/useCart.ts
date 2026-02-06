/**
 * Cart hook for managing shopping cart operations.
 */
import { useCallback } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@/store/store';
import {
  selectCartItems,
  selectCartItemCount,
  selectCartSummary,
} from '@/store/selectors';
import type { CartItem, CartSummary, Product, SelectedVariant } from '@/types/models.types';

export interface UseCartReturn {
  /** Cart items */
  items: CartItem[];
  /** Total number of items */
  itemCount: number;
  /** Cart summary with totals */
  summary: CartSummary;
  /** Add product to cart */
  addToCart: (product: Product, quantity: number, variants?: SelectedVariant[]) => void;
  /** Update item quantity */
  updateQuantity: (itemId: string, quantity: number) => void;
  /** Remove item from cart */
  removeFromCart: (itemId: string) => void;
  /** Clear entire cart */
  clearCart: () => void;
  /** Check if cart is empty */
  isEmpty: boolean;
}

/**
 * Hook for cart operations.
 *
 * @example
 * const { items, summary, addToCart, removeFromCart } = useCart();
 */
export function useCart(): UseCartReturn {
  const items = useStore(selectCartItems);
  const itemCount = useStore(selectCartItemCount);
  const summary = useStore(useShallow(selectCartSummary));

  const addToCart = useCallback(
    (product: Product, quantity: number, variants?: SelectedVariant[]) => {
      useStore.getState().addToCart(product, quantity, variants);
      useStore.getState().addToast({
        type: 'success',
        message: `${product.name} added to cart`,
      });
    },
    []
  );

  const updateQuantity = useCallback(
    (itemId: string, quantity: number) => {
      useStore.getState().updateQuantity(itemId, quantity);
    },
    []
  );

  const removeFromCart = useCallback(
    (itemId: string) => {
      const item = items.find((i) => i.id === itemId);
      useStore.getState().removeFromCart(itemId);
      if (item) {
        useStore.getState().addToast({
          type: 'info',
          message: `${item.product.name} removed from cart`,
        });
      }
    },
    [items]
  );

  const clearCart = useCallback(() => {
    useStore.getState().clearCart();
    useStore.getState().addToast({
      type: 'info',
      message: 'Cart cleared',
    });
  }, []);

  return {
    items,
    itemCount,
    summary,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    isEmpty: items.length === 0,
  };
}
