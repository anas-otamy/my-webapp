/**
 * Cart item component for shopping cart display.
 *
 * @example
 * <CartItem item={cartItem} onUpdateQuantity={handleUpdate} onRemove={handleRemove} />
 */
import { memo, type HTMLAttributes } from 'react';
import clsx from 'clsx';
import { Image } from '@/components/atoms/Image';
import { Text } from '@/components/atoms/Text';
import { Icon } from '@/components/atoms/Icon';
import { PriceDisplay } from '../PriceDisplay/PriceDisplay';
import { QuantitySelector } from '../QuantitySelector/QuantitySelector';
import type { CartItem as CartItemType } from '@/types/models.types';
import styles from './CartItem.module.css';

export interface CartItemProps extends HTMLAttributes<HTMLDivElement> {
  /** Cart item data */
  item: CartItemType;
  /** Quantity change handler */
  onUpdateQuantity?: (itemId: string, quantity: number) => void;
  /** Remove item handler */
  onRemove?: (itemId: string) => void;
  /** Click handler for navigating to product */
  onPress?: (item: CartItemType) => void;
}

export const CartItem = memo(function CartItem({
  item,
  onUpdateQuantity,
  onRemove,
  onPress,
  className,
  ...props
}: CartItemProps) {
  const { product, quantity, selectedVariants } = item;
  const primaryImage = product.images.find((img) => img.isPrimary) || product.images[0];

  const handleQuantityChange = (newQuantity: number) => {
    onUpdateQuantity?.(item.id, newQuantity);
  };

  const handleRemove = () => {
    onRemove?.(item.id);
  };

  const handlePress = () => {
    onPress?.(item);
  };

  const variantText = selectedVariants?.map((v) => v.label).join(', ');

  return (
    <div className={clsx(styles.item, className)} {...props}>
      <div className={styles.imageWrapper} onClick={handlePress} role="button" tabIndex={0}>
        <Image
          src={primaryImage?.url}
          alt={primaryImage?.alt || product.name}
          aspectRatio="square"
          className={styles.image}
        />
      </div>

      <div className={styles.details}>
        <div className={styles.header}>
          <div className={styles.info} onClick={handlePress} role="button" tabIndex={0}>
            <Text variant="body" maxLines={2} className={styles.name}>
              {product.name}
            </Text>
            {variantText && (
              <Text variant="caption" color="secondary">
                {variantText}
              </Text>
            )}
          </div>

          {onRemove && (
            <button
              className={styles.removeButton}
              onClick={handleRemove}
              aria-label="Remove from cart"
            >
              <Icon name="x" size="sm" />
            </button>
          )}
        </div>

        <div className={styles.footer}>
          <PriceDisplay
            price={product.price * quantity}
            currency={product.currency}
            size="sm"
          />

          {onUpdateQuantity && (
            <QuantitySelector
              value={quantity}
              onChange={handleQuantityChange}
              min={1}
              max={product.stockQuantity || 99}
              size="sm"
            />
          )}
        </div>
      </div>
    </div>
  );
});
