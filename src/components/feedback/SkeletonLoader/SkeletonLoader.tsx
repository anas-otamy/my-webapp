/**
 * Skeleton loader component for content placeholders.
 *
 * @example
 * <SkeletonLoader width="100%" height={20} />
 * <SkeletonLoader variant="circle" size={48} />
 */
import { type HTMLAttributes } from 'react';
import clsx from 'clsx';
import styles from './SkeletonLoader.module.css';

export type SkeletonVariant = 'text' | 'rect' | 'circle';

export interface SkeletonLoaderProps extends HTMLAttributes<HTMLDivElement> {
  /** Shape variant */
  variant?: SkeletonVariant;
  /** Width (string or number) */
  width?: string | number;
  /** Height (string or number) */
  height?: string | number;
  /** Size for circle variant */
  size?: number;
  /** Number of lines for text variant */
  lines?: number;
  /** Animation */
  animation?: 'pulse' | 'wave' | 'none';
}

export function SkeletonLoader({
  variant = 'text',
  width,
  height,
  size,
  lines = 1,
  animation = 'wave',
  className,
  style,
  ...props
}: SkeletonLoaderProps) {
  const getStyles = (): React.CSSProperties => {
    const baseStyle: React.CSSProperties = { ...style };

    if (variant === 'circle' && size) {
      baseStyle.width = size;
      baseStyle.height = size;
    } else {
      if (width) baseStyle.width = typeof width === 'number' ? `${width}px` : width;
      if (height) baseStyle.height = typeof height === 'number' ? `${height}px` : height;
    }

    return baseStyle;
  };

  if (variant === 'text' && lines > 1) {
    return (
      <div className={styles.textContainer} {...props}>
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className={clsx(
              styles.skeleton,
              styles[variant],
              styles[animation],
              i === lines - 1 && styles.lastLine,
              className
            )}
            style={i === lines - 1 ? { width: '80%' } : undefined}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={clsx(styles.skeleton, styles[variant], styles[animation], className)}
      style={getStyles()}
      {...props}
    />
  );
}

/** Pre-built skeleton for product cards */
export function ProductCardSkeleton({ className }: { className?: string }) {
  return (
    <div className={clsx(styles.productCard, className)}>
      <SkeletonLoader variant="rect" width="100%" height={150} />
      <div className={styles.productCardContent}>
        <SkeletonLoader variant="text" width="40%" height={12} />
        <SkeletonLoader variant="text" lines={2} />
        <SkeletonLoader variant="text" width="60%" height={16} />
      </div>
    </div>
  );
}
