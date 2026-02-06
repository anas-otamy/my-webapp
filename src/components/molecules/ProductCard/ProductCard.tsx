/**
 * Product card component for catalog display.
 * Optimized with memo for list rendering performance.
 *
 * @example
 * <ProductCard product={product} onPress={handlePress} onAddToCart={handleAdd} />
 */
import { memo, forwardRef, type HTMLAttributes } from 'react';
import clsx from 'clsx';
import { Image } from '@/components/atoms/Image';
import { Text } from '@/components/atoms/Text';
import { Icon } from '@/components/atoms/Icon';
import { PriceDisplay } from '../PriceDisplay/PriceDisplay';
import type { Product } from '@/types/models.types';
import styles from './ProductCard.module.css';

export interface ProductCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onClick'> {
  /** Product data */
  product: Product;
  /** Click handler for card */
  onPress?: (product: Product) => void;
  /** Add to cart handler */
  onAddToCart?: (product: Product) => void;
  /** Layout variant */
  variant?: 'vertical' | 'horizontal';
}

export const ProductCard = memo(
  forwardRef<HTMLDivElement, ProductCardProps>(
    ({ product, onPress, onAddToCart, variant = 'vertical', className, ...props }, ref) => {
      const primaryImage = product.images.find((img) => img.isPrimary) || product.images[0];

      const handleClick = () => {
        onPress?.(product);
      };

      const handleAddToCart = (e: React.MouseEvent) => {
        e.stopPropagation();
        onAddToCart?.(product);
      };

      return (
        <div
          ref={ref}
          className={clsx(styles.card, styles[variant], className)}
          onClick={handleClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && handleClick()}
          {...props}
        >
          <div className={styles.imageContainer}>
            <Image
              src={primaryImage?.url}
              alt={primaryImage?.alt || product.name}
              aspectRatio="square"
              className={styles.image}
            />
            {!product.inStock && (
              <div className={styles.outOfStock}>
                <Text variant="caption" color="inverse">
                  Out of Stock
                </Text>
              </div>
            )}
          </div>

          <div className={styles.content}>
            <Text variant="bodySmall" color="secondary" truncate className={styles.category}>
              {product.category.name}
            </Text>

            <Text variant="body" maxLines={2} className={styles.name}>
              {product.name}
            </Text>

            <div className={styles.rating}>
              <Icon name="starFilled" size="xs" color="tertiary" />
              <Text variant="caption" color="secondary">
                {product.rating.toFixed(1)} ({product.reviewCount})
              </Text>
            </div>

            <div className={styles.footer}>
              <PriceDisplay
                price={product.price}
                compareAtPrice={product.compareAtPrice}
                currency={product.currency}
              />

              {onAddToCart && product.inStock && (
                <button
                  className={styles.addButton}
                  onClick={handleAddToCart}
                  aria-label={`Add ${product.name} to cart`}
                >
                  <Icon name="plus" size="sm" />
                </button>
              )}
            </div>
          </div>
        </div>
      );
    }
  )
);

ProductCard.displayName = 'ProductCard';
