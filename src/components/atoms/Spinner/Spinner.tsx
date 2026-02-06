/**
 * Loading spinner component.
 * Accessible spinning indicator for loading states.
 *
 * @example
 * <Spinner />
 * <Spinner size="lg" color="primary" />
 */
import { forwardRef, type HTMLAttributes } from 'react';
import clsx from 'clsx';
import styles from './Spinner.module.css';

export type SpinnerSize = 'sm' | 'md' | 'lg';

export interface SpinnerProps extends HTMLAttributes<HTMLDivElement> {
  /** Spinner size */
  size?: SpinnerSize;
  /** Accessibility label */
  label?: string;
}

export const Spinner = forwardRef<HTMLDivElement, SpinnerProps>(
  ({ size = 'md', label = 'Loading', className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={clsx(styles.spinner, styles[size], className)}
        role="status"
        aria-label={label}
        {...props}
      >
        <svg viewBox="0 0 24 24" className={styles.svg}>
          <circle
            className={styles.circle}
            cx="12"
            cy="12"
            r="10"
            fill="none"
            strokeWidth="3"
          />
        </svg>
        <span className="visually-hidden">{label}</span>
      </div>
    );
  }
);

Spinner.displayName = 'Spinner';
