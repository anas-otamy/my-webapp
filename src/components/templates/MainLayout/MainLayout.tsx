/**
 * Main layout template with header and bottom navigation.
 * Handles safe area padding and content scrolling.
 *
 * @example
 * <MainLayout title="Products" showBack>
 *   <ProductGrid products={products} />
 * </MainLayout>
 */
import { type ReactNode, type HTMLAttributes } from 'react';
import clsx from 'clsx';
import { Header, type HeaderProps } from '@/components/organisms/Header';
import { BottomNavigation } from '@/components/organisms/BottomNavigation';
import styles from './MainLayout.module.css';

export interface MainLayoutProps extends HTMLAttributes<HTMLDivElement> {
  /** Page content */
  children: ReactNode;
  /** Header props */
  headerProps?: HeaderProps;
  /** Hide header */
  hideHeader?: boolean;
  /** Hide bottom navigation */
  hideBottomNav?: boolean;
  /** Add padding to content area */
  padded?: boolean;
}

export function MainLayout({
  children,
  headerProps,
  hideHeader = false,
  hideBottomNav = false,
  padded = true,
  className,
  ...props
}: MainLayoutProps) {
  return (
    <div className={clsx(styles.layout, className)} {...props}>
      {!hideHeader && <Header bordered {...headerProps} />}

      <main
        className={clsx(
          styles.content,
          padded && styles.padded,
          !hideBottomNav && styles.withBottomNav
        )}
      >
        {children}
      </main>

      {!hideBottomNav && <BottomNavigation />}
    </div>
  );
}
