/**
 * Error screen component for displaying errors with retry option.
 *
 * @example
 * <ErrorScreen message="Failed to load products" onRetry={refetch} />
 */
import { type HTMLAttributes } from 'react';
import clsx from 'clsx';
import { Text } from '@/components/atoms/Text';
import { Button } from '@/components/atoms/Button';
import { Icon } from '@/components/atoms/Icon';
import styles from './ErrorScreen.module.css';

export interface ErrorScreenProps extends HTMLAttributes<HTMLDivElement> {
  /** Error title */
  title?: string;
  /** Error message */
  message?: string;
  /** Error code */
  code?: string;
  /** Retry handler */
  onRetry?: () => void;
  /** Go back handler */
  onBack?: () => void;
  /** Show as full screen */
  fullScreen?: boolean;
}

export function ErrorScreen({
  title = 'Something went wrong',
  message = 'An unexpected error occurred. Please try again.',
  code,
  onRetry,
  onBack,
  fullScreen = false,
  className,
  ...props
}: ErrorScreenProps) {
  return (
    <div
      className={clsx(styles.container, fullScreen && styles.fullScreen, className)}
      role="alert"
      {...props}
    >
      <div className={styles.iconWrapper}>
        <Icon name="x" size="xl" color="error" />
      </div>

      <Text variant="h3" align="center" className={styles.title}>
        {title}
      </Text>

      <Text variant="body" color="secondary" align="center" className={styles.message}>
        {message}
      </Text>

      {code && (
        <Text variant="caption" color="tertiary" align="center">
          Error code: {code}
        </Text>
      )}

      <div className={styles.actions}>
        {onRetry && (
          <Button variant="primary" onClick={onRetry}>
            Try Again
          </Button>
        )}
        {onBack && (
          <Button variant="secondary" onClick={onBack}>
            Go Back
          </Button>
        )}
      </div>
    </div>
  );
}
