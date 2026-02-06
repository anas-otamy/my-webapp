/**
 * Domain model type definitions for the marketplace application.
 */

/** Product category */
export interface Category {
  id: string;
  name: string;
  slug: string;
  imageUrl?: string;
}

/** Product variant option (e.g., size, color) */
export interface ProductVariant {
  id: string;
  name: string;
  type: 'size' | 'color' | 'material' | 'other';
  options: VariantOption[];
}

export interface VariantOption {
  id: string;
  label: string;
  value: string;
  priceModifier?: number;
  available: boolean;
}

/** Product image */
export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  isPrimary: boolean;
}

/** Product model */
export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription?: string;
  price: number;
  compareAtPrice?: number;
  currency: string;
  images: ProductImage[];
  category: Category;
  variants?: ProductVariant[];
  rating: number;
  reviewCount: number;
  inStock: boolean;
  stockQuantity?: number;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}

/** Product filters for catalog */
export interface ProductFilters {
  categoryId?: string;
  minPrice?: number;
  maxPrice?: number;
  inStockOnly?: boolean;
  sortBy?: 'price-asc' | 'price-desc' | 'newest' | 'rating' | 'popular';
  search?: string;
}

/** Selected variant for cart item */
export interface SelectedVariant {
  variantId: string;
  optionId: string;
  label: string;
  value: string;
}

/** Cart item */
export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  selectedVariants?: SelectedVariant[];
  addedAt: string;
}

/** Cart summary */
export interface CartSummary {
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  itemCount: number;
}

/** User address */
export interface Address {
  id: string;
  fullName: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone?: string;
  isDefault: boolean;
}

/** User model */
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  addresses: Address[];
  createdAt: string;
}

/** Order status */
export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded';

/** Order item */
export interface OrderItem {
  id: string;
  product: Product;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  selectedVariants?: SelectedVariant[];
}

/** Order model */
export interface Order {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  shippingAddress: Address;
  billingAddress: Address;
  createdAt: string;
  updatedAt: string;
}

/** Toast notification */
export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  duration?: number;
}

/** API pagination */
export interface PaginationMeta {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

/** Paginated API response */
export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

/** API error response */
export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, string>;
}
