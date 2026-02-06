/**
 * Price display component with sale/comparison price support.
 *
 * @example
 * <PriceDisplay price={29.99} compareAtPrice={39.99} />
 */
import { memo, type HTMLAttributes } from 'react';
import clsx from 'clsx';
import { Text } from '@/components/atoms/Text';
import { formatPrice } from '@/utils/formatters';
import styles from './PriceDisplay.module.css';

export interface PriceDisplayProps extends HTMLAttributes<HTMLDivElement> {
  /** Current price */
  price: number;
  /** Original/comparison price */
  compareAtPrice?: number;
  /** Currency code */
  currency?: string;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
}

export const PriceDisplay = memo(function PriceDisplay({
  price,
  compareAtPrice,
  currency = 'USD',
  size = 'md',
  className,
  ...props
}: PriceDisplayProps) {
  const isOnSale = compareAtPrice && compareAtPrice > price;
  const discountPercent = isOnSale
    ? Math.round(((compareAtPrice - price) / compareAtPrice) * 100)
    : 0;

  const priceVariant = size === 'lg' ? 'h3' : size === 'sm' ? 'bodySmall' : 'body';

  return (
    <div className={clsx(styles.container, styles[size], className)} {...props}>
      <Text variant={priceVariant} bold className={clsx(isOnSale && styles.salePrice)}>
        {formatPrice(price, currency)}
      </Text>

      {isOnSale && (
        <>
          <Text
            variant={size === 'lg' ? 'body' : 'caption'}
            color="tertiary"
            className={styles.comparePrice}
          >
            {formatPrice(compareAtPrice, currency)}
          </Text>
          <span className={styles.discount}>-{discountPercent}%</span>
        </>
      )}
    </div>
  );
});
