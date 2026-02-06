/**
 * Product API service.
 * Handles all product-related API calls.
 */
import { apiClient } from '@/services/api/apiClient';
import type { Product, ProductFilters, PaginatedResponse } from '@/types/models.types';
import { PAGINATION } from '@/constants/config';

/** Get paginated products with filters */
export async function getProducts(
  filters?: ProductFilters,
  page = 1,
  pageSize = PAGINATION.DEFAULT_PAGE_SIZE
): Promise<PaginatedResponse<Product>> {
  const response = await apiClient.get<PaginatedResponse<Product>>('/products', {
    params: {
      page,
      pageSize,
      ...filters,
    },
  });
  return response.data;
}

/** Get single product by ID */
export async function getProductById(productId: string): Promise<Product> {
  const response = await apiClient.get<Product>(`/products/${productId}`);
  return response.data;
}

/** Get featured products */
export async function getFeaturedProducts(): Promise<Product[]> {
  const response = await apiClient.get<Product[]>('/products/featured');
  return response.data;
}

/** Search products */
export async function searchProducts(
  query: string,
  page = 1,
  pageSize = PAGINATION.DEFAULT_PAGE_SIZE
): Promise<PaginatedResponse<Product>> {
  const response = await apiClient.get<PaginatedResponse<Product>>('/products/search', {
    params: { q: query, page, pageSize },
  });
  return response.data;
}

/** Get products by category */
export async function getProductsByCategory(
  categoryId: string,
  page = 1,
  pageSize = PAGINATION.DEFAULT_PAGE_SIZE
): Promise<PaginatedResponse<Product>> {
  const response = await apiClient.get<PaginatedResponse<Product>>(
    `/categories/${categoryId}/products`,
    { params: { page, pageSize } }
  );
  return response.data;
}

/**
 * Mock product data for development.
 * Remove when connecting to real API.
 */
export function getMockProducts(): Product[] {
  const categories = [
    { id: '1', name: 'Electronics', slug: 'electronics' },
    { id: '2', name: 'Clothing', slug: 'clothing' },
    { id: '3', name: 'Home & Garden', slug: 'home-garden' },
  ];

  return Array.from({ length: 12 }, (_, i) => ({
    id: `product-${i + 1}`,
    name: `Product ${i + 1}`,
    slug: `product-${i + 1}`,
    description: 'This is a sample product description that provides details about the item.',
    shortDescription: 'Sample product',
    price: Math.floor(Math.random() * 100) + 9.99,
    compareAtPrice: Math.random() > 0.5 ? Math.floor(Math.random() * 50) + 50 : undefined,
    currency: 'USD',
    images: [
      {
        id: `img-${i + 1}`,
        url: `https://picsum.photos/seed/${i + 1}/400/400`,
        alt: `Product ${i + 1}`,
        isPrimary: true,
      },
    ],
    category: categories[i % categories.length],
    rating: Math.round((Math.random() * 2 + 3) * 10) / 10,
    reviewCount: Math.floor(Math.random() * 500) + 10,
    inStock: Math.random() > 0.2,
    stockQuantity: Math.floor(Math.random() * 100) + 1,
    tags: ['featured', 'new'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }));
}
