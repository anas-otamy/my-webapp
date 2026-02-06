/**
 * Optimized image component with loading states.
 * Supports lazy loading, aspect ratios, and fallbacks.
 *
 * @example
 * <Image src={product.imageUrl} alt={product.name} aspectRatio="square" />
 */
import { forwardRef, useState, type ImgHTMLAttributes } from 'react';
import clsx from 'clsx';
import styles from './Image.module.css';

export type ImageAspectRatio = 'auto' | 'square' | '4:3' | '16:9' | '3:4';

export interface ImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  /** Aspect ratio for container */
  aspectRatio?: ImageAspectRatio;
  /** Fallback image URL */
  fallback?: string;
  /** Object fit behavior */
  fit?: 'cover' | 'contain' | 'fill';
  /** Show skeleton loader while loading */
  showSkeleton?: boolean;
}

const DEFAULT_FALLBACK =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23e2e8f0"%3E%3Crect width="24" height="24"/%3E%3Cpath d="M4 16l4-4 4 4 4-6 4 6" stroke="%2394a3b8" fill="none"/%3E%3C/svg%3E';

export const Image = forwardRef<HTMLImageElement, ImageProps>(
  (
    {
      src,
      alt,
      aspectRatio = 'auto',
      fallback = DEFAULT_FALLBACK,
      fit = 'cover',
      showSkeleton = true,
      className,
      onLoad,
      onError,
      ...props
    },
    ref
  ) => {
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);

    const handleLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
      setIsLoading(false);
      onLoad?.(e);
    };

    const handleError = (e: React.SyntheticEvent<HTMLImageElement>) => {
      setIsLoading(false);
      setHasError(true);
      onError?.(e);
    };

    const imageSrc = hasError ? fallback : src;

    return (
      <div
        className={clsx(
          styles.container,
          styles[`aspect-${aspectRatio.replace(':', '-')}`],
          className
        )}
      >
        {showSkeleton && isLoading && <div className={styles.skeleton} />}
        <img
          ref={ref}
          src={imageSrc}
          alt={alt}
          className={clsx(styles.image, styles[`fit-${fit}`], isLoading && styles.loading)}
          loading="lazy"
          decoding="async"
          onLoad={handleLoad}
          onError={handleError}
          {...props}
        />
      </div>
    );
  }
);

Image.displayName = 'Image';
