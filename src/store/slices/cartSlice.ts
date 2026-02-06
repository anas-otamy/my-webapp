/**
 * Cart slice for Zustand store.
 * Manages shopping cart state with add, remove, and quantity operations.
 */
import type { StateCreator } from 'zustand';
import type { CartItem, Product, SelectedVariant } from '@/types/models.types';

export interface CartSlice {
  /** Cart items */
  items: CartItem[];

  /** Actions */
  addToCart: (product: Product, quantity: number, selectedVariants?: SelectedVariant[]) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;

  /** Computed helpers (implemented as actions for persistence compatibility) */
  getItemCount: () => number;
  getSubtotal: () => number;
}

/**
 * Generate unique cart item ID based on product and variants.
 */
const generateCartItemId = (productId: string, variants?: SelectedVariant[]): string => {
  if (!variants || variants.length === 0) {
    return productId;
  }
  const variantKey = variants
    .map((v) => `${v.variantId}:${v.optionId}`)
    .sort()
    .join('|');
  return `${productId}_${variantKey}`;
};

export const createCartSlice: StateCreator<CartSlice> = (set, get) => ({
  items: [],

  addToCart: (product, quantity, selectedVariants) => {
    const itemId = generateCartItemId(product.id, selectedVariants);

    set((state) => {
      const existingIndex = state.items.findIndex((item) => item.id === itemId);

      if (existingIndex >= 0) {
        // Update quantity of existing item
        const updatedItems = [...state.items];
        updatedItems[existingIndex] = {
          ...updatedItems[existingIndex],
          quantity: updatedItems[existingIndex].quantity + quantity,
        };
        return { items: updatedItems };
      }

      // Add new item
      const newItem: CartItem = {
        id: itemId,
        product,
        quantity,
        selectedVariants,
        addedAt: new Date().toISOString(),
      };

      return { items: [...state.items, newItem] };
    });
  },

  removeFromCart: (itemId) => {
    set((state) => ({
      items: state.items.filter((item) => item.id !== itemId),
    }));
  },

  updateQuantity: (itemId, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(itemId);
      return;
    }

    set((state) => ({
      items: state.items.map((item) =>
        item.id === itemId ? { ...item, quantity } : item
      ),
    }));
  },

  clearCart: () => set({ items: [] }),

  getItemCount: () => {
    return get().items.reduce((total, item) => total + item.quantity, 0);
  },

  getSubtotal: () => {
    return get().items.reduce((total, item) => {
      const variantPriceModifier =
        item.selectedVariants?.reduce((mod, v) => {
          // Find the variant option and get its price modifier
          const variant = item.product.variants?.find((pv) => pv.id === v.variantId);
          const option = variant?.options.find((o) => o.id === v.optionId);
          return mod + (option?.priceModifier || 0);
        }, 0) || 0;

      const itemPrice = item.product.price + variantPriceModifier;
      return total + itemPrice * item.quantity;
    }, 0);
  },
});
