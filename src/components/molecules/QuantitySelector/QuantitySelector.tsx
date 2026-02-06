/**
 * Quantity selector component with increment/decrement buttons.
 *
 * @example
 * <QuantitySelector value={1} onChange={setQuantity} min={1} max={10} />
 */
import { memo, type HTMLAttributes } from 'react';
import clsx from 'clsx';
import { Icon } from '@/components/atoms/Icon';
import { Text } from '@/components/atoms/Text';
import styles from './QuantitySelector.module.css';

export interface QuantitySelectorProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Current quantity value */
  value: number;
  /** Change handler */
  onChange: (value: number) => void;
  /** Minimum value */
  min?: number;
  /** Maximum value */
  max?: number;
  /** Size variant */
  size?: 'sm' | 'md';
  /** Disable the selector */
  disabled?: boolean;
}

export const QuantitySelector = memo(function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 99,
  size = 'md',
  disabled = false,
  className,
  ...props
}: QuantitySelectorProps) {
  const canDecrement = value > min && !disabled;
  const canIncrement = value < max && !disabled;

  const handleDecrement = () => {
    if (canDecrement) {
      onChange(value - 1);
    }
  };

  const handleIncrement = () => {
    if (canIncrement) {
      onChange(value + 1);
    }
  };

  return (
    <div className={clsx(styles.container, styles[size], disabled && styles.disabled, className)} {...props}>
      <button
        type="button"
        className={clsx(styles.button, !canDecrement && styles.buttonDisabled)}
        onClick={handleDecrement}
        disabled={!canDecrement}
        aria-label="Decrease quantity"
      >
        <Icon name="minus" size={size === 'sm' ? 'xs' : 'sm'} />
      </button>

      <Text variant={size === 'sm' ? 'bodySmall' : 'body'} className={styles.value}>
        {value}
      </Text>

      <button
        type="button"
        className={clsx(styles.button, !canIncrement && styles.buttonDisabled)}
        onClick={handleIncrement}
        disabled={!canIncrement}
        aria-label="Increase quantity"
      >
        <Icon name="plus" size={size === 'sm' ? 'xs' : 'sm'} />
      </button>
    </div>
  );
});
