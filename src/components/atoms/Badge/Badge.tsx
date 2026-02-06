/**
 * Badge component for counts and status indicators.
 * Commonly used for cart count and notifications.
 *
 * @example
 * <Badge count={3} />
 * <Badge variant="success">New</Badge>
 */
import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import clsx from 'clsx';
import styles from './Badge.module.css';

export type BadgeVariant = 'default' | 'primary' | 'success' | 'warning' | 'error';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Visual style variant */
  variant?: BadgeVariant;
  /** Numeric count to display */
  count?: number;
  /** Max count before showing "+" */
  maxCount?: number;
  /** Badge content (alternative to count) */
  children?: ReactNode;
  /** Show as dot without content */
  dot?: boolean;
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      variant = 'primary',
      count,
      maxCount = 99,
      children,
      dot = false,
      className,
      ...props
    },
    ref
  ) => {
    if (dot) {
      return (
        <span
          ref={ref}
          className={clsx(styles.badge, styles.dot, styles[variant], className)}
          {...props}
        />
      );
    }

    let content: ReactNode = children;
    if (count !== undefined) {
      content = count > maxCount ? `${maxCount}+` : count;
    }

    if (count !== undefined && count <= 0) {
      return null;
    }

    return (
      <span
        ref={ref}
        className={clsx(styles.badge, styles[variant], className)}
        {...props}
      >
        {content}
      </span>
    );
  }
);

Badge.displayName = 'Badge';
