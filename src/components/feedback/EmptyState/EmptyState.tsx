/**
 * Empty state component for when no content is available.
 *
 * @example
 * <EmptyState
 *   icon="cart"
 *   title="Your cart is empty"
 *   description="Add items to get started"
 *   actionLabel="Browse Products"
 *   onAction={goToProducts}
 * />
 */
import { type HTMLAttributes, type ReactNode } from 'react';
import clsx from 'clsx';
import { Text } from '@/components/atoms/Text';
import { Button } from '@/components/atoms/Button';
import { Icon, type IconName } from '@/components/atoms/Icon';
import styles from './EmptyState.module.css';

export interface EmptyStateProps extends HTMLAttributes<HTMLDivElement> {
  /** Icon to display */
  icon?: IconName;
  /** Custom icon element */
  iconElement?: ReactNode;
  /** Title text */
  title: string;
  /** Description text */
  description?: string;
  /** Action button label */
  actionLabel?: string;
  /** Action button handler */
  onAction?: () => void;
}

export function EmptyState({
  icon,
  iconElement,
  title,
  description,
  actionLabel,
  onAction,
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div className={clsx(styles.container, className)} {...props}>
      {iconElement || (icon && (
        <div className={styles.iconWrapper}>
          <Icon name={icon} size="xl" color="tertiary" />
        </div>
      ))}

      <Text variant="h4" align="center" className={styles.title}>
        {title}
      </Text>

      {description && (
        <Text variant="body" color="secondary" align="center" className={styles.description}>
          {description}
        </Text>
      )}

      {actionLabel && onAction && (
        <Button variant="primary" onClick={onAction} className={styles.action}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
