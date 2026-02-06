/**
 * Cart summary component showing totals and checkout action.
 *
 * @example
 * <CartSummary onCheckout={handleCheckout} />
 */
import { memo, type HTMLAttributes } from 'react';
import clsx from 'clsx';
import { useShallow } from 'zustand/react/shallow';
import { Text } from '@/components/atoms/Text';
import { Button } from '@/components/atoms/Button';
import { useStore } from '@/store/store';
import { selectCartSummary } from '@/store/selectors';
import { formatPrice } from '@/utils/formatters';
import styles from './CartSummary.module.css';

export interface CartSummaryProps extends HTMLAttributes<HTMLDivElement> {
  /** Checkout button handler */
  onCheckout?: () => void;
  /** Show detailed breakdown */
  showDetails?: boolean;
  /** Checkout button loading state */
  loading?: boolean;
}

export const CartSummary = memo(function CartSummary({
  onCheckout,
  showDetails = true,
  loading = false,
  className,
  ...props
}: CartSummaryProps) {
  const summary = useStore(useShallow(selectCartSummary));
  const { subtotal, shipping, tax, discount, total, itemCount } = summary;

  if (itemCount === 0) {
    return null;
  }

  return (
    <div className={clsx(styles.container, className)} {...props}>
      {showDetails && (
        <div className={styles.details}>
          <div className={styles.row}>
            <Text variant="body" color="secondary">
              Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'})
            </Text>
            <Text variant="body">{formatPrice(subtotal)}</Text>
          </div>

          {discount > 0 && (
            <div className={styles.row}>
              <Text variant="body" color="secondary">
                Discount
              </Text>
              <Text variant="body" color="success">
                -{formatPrice(discount)}
              </Text>
            </div>
          )}

          <div className={styles.row}>
            <Text variant="body" color="secondary">
              Shipping
            </Text>
            <Text variant="body">
              {shipping === 0 ? 'Free' : formatPrice(shipping)}
            </Text>
          </div>

          <div className={styles.row}>
            <Text variant="body" color="secondary">
              Estimated Tax
            </Text>
            <Text variant="body">{formatPrice(tax)}</Text>
          </div>

          <div className={styles.divider} />
        </div>
      )}

      <div className={styles.total}>
        <Text variant="h3">Total</Text>
        <Text variant="h3">{formatPrice(total)}</Text>
      </div>

      {onCheckout && (
        <Button
          variant="primary"
          size="lg"
          fullWidth
          loading={loading}
          onClick={onCheckout}
          className={styles.checkoutButton}
        >
          Proceed to Checkout
        </Button>
      )}
    </div>
  );
});
