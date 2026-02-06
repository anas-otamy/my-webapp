/**
 * Fullscreen layout template without navigation.
 * Used for checkout, modals, and focused flows.
 *
 * @example
 * <FullscreenLayout title="Checkout" onClose={handleClose}>
 *   <CheckoutForm />
 * </FullscreenLayout>
 */
import { type ReactNode, type HTMLAttributes } from 'react';
import clsx from 'clsx';
import { Header } from '@/components/organisms/Header';
import { Icon } from '@/components/atoms/Icon';
import styles from './FullscreenLayout.module.css';

export interface FullscreenLayoutProps extends HTMLAttributes<HTMLDivElement> {
  /** Page content */
  children: ReactNode;
  /** Page title */
  title?: string;
  /** Close/dismiss handler */
  onClose?: () => void;
  /** Show back button instead of close */
  showBack?: boolean;
  /** Back button handler */
  onBack?: () => void;
  /** Add padding to content */
  padded?: boolean;
}

export function FullscreenLayout({
  children,
  title,
  onClose,
  showBack = false,
  onBack,
  padded = true,
  className,
  ...props
}: FullscreenLayoutProps) {
  const rightContent = onClose && !showBack && (
    <button onClick={onClose} aria-label="Close">
      <Icon name="x" size="md" />
    </button>
  );

  return (
    <div className={clsx(styles.layout, className)} {...props}>
      <Header
        title={title}
        showBack={showBack}
        onBack={onBack}
        rightContent={rightContent}
        bordered
      />

      <main className={clsx(styles.content, padded && styles.padded)}>
        {children}
      </main>
    </div>
  );
}
