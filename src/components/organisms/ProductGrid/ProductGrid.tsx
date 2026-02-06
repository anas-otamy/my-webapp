/**
 * Product grid component for displaying product catalog.
 *
 * @example
 * <ProductGrid products={products} onProductPress={handlePress} />
 */
import { memo, type HTMLAttributes } from 'react';
import clsx from 'clsx';
import { ProductCard } from '@/components/molecules/ProductCard';
import type { Product } from '@/types/models.types';
import styles from './ProductGrid.module.css';

export interface ProductGridProps extends HTMLAttributes<HTMLDivElement> {
  /** Products to display */
  products: Product[];
  /** Product click handler */
  onProductPress?: (product: Product) => void;
  /** Add to cart handler */
  onAddToCart?: (product: Product) => void;
  /** Number of columns on mobile */
  columns?: 1 | 2;
  /** Gap between items */
  gap?: 'sm' | 'md' | 'lg';
}

export const ProductGrid = memo(function ProductGrid({
  products,
  onProductPress,
  onAddToCart,
  columns = 2,
  gap = 'md',
  className,
  ...props
}: ProductGridProps) {
  if (products.length === 0) {
    return null;
  }

  return (
    <div
      className={clsx(
        styles.grid,
        styles[`columns-${columns}`],
        styles[`gap-${gap}`],
        className
      )}
      {...props}
    >
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onPress={onProductPress}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
});
