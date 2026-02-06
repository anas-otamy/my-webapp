/**
 * Full-screen loading indicator.
 *
 * @example
 * <LoadingScreen message="Loading products..." />
 */
import { type HTMLAttributes } from 'react';
import clsx from 'clsx';
import { Spinner } from '@/components/atoms/Spinner';
import { Text } from '@/components/atoms/Text';
import styles from './LoadingScreen.module.css';

export interface LoadingScreenProps extends HTMLAttributes<HTMLDivElement> {
  /** Loading message */
  message?: string;
  /** Show as overlay over content */
  overlay?: boolean;
}

export function LoadingScreen({
  message = 'Loading...',
  overlay = false,
  className,
  ...props
}: LoadingScreenProps) {
  return (
    <div
      className={clsx(styles.container, overlay && styles.overlay, className)}
      role="status"
      aria-live="polite"
      {...props}
    >
      <Spinner size="lg" />
      {message && (
        <Text variant="body" color="secondary" className={styles.message}>
          {message}
        </Text>
      )}
    </div>
  );
}
