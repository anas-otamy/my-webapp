/**
 * App header component with platform-aware navigation.
 *
 * @example
 * <Header title="Products" onBack={handleBack} />
 * <Header title="Cart" rightContent={<CartIcon />} />
 */
import { memo, type HTMLAttributes, type ReactNode } from 'react';
import clsx from 'clsx';
import { Text } from '@/components/atoms/Text';
import { Icon } from '@/components/atoms/Icon';
import { usePlatform } from '@/hooks/usePlatform';
import styles from './Header.module.css';

export interface HeaderProps extends HTMLAttributes<HTMLElement> {
  /** Page title */
  title?: string;
  /** Show back button */
  showBack?: boolean;
  /** Back button handler */
  onBack?: () => void;
  /** Content for left side */
  leftContent?: ReactNode;
  /** Content for right side */
  rightContent?: ReactNode;
  /** Transparent background */
  transparent?: boolean;
  /** Border at bottom */
  bordered?: boolean;
}

export const Header = memo(function Header({
  title,
  showBack = false,
  onBack,
  leftContent,
  rightContent,
  transparent = false,
  bordered = false,
  className,
  ...props
}: HeaderProps) {
  const { isIOS } = usePlatform();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else if (window.history.length > 1) {
      window.history.back();
    }
  };

  const backIcon = isIOS ? 'chevronLeft' : 'chevronLeft';

  return (
    <header
      className={clsx(
        styles.header,
        transparent && styles.transparent,
        bordered && styles.bordered,
        className
      )}
      {...props}
    >
      <div className={styles.left}>
        {showBack && (
          <button className={styles.backButton} onClick={handleBack} aria-label="Go back">
            <Icon name={backIcon} size="md" />
            {isIOS && <Text variant="body">Back</Text>}
          </button>
        )}
        {leftContent}
      </div>

      {title && (
        <Text variant="h4" className={styles.title}>
          {title}
        </Text>
      )}

      <div className={styles.right}>{rightContent}</div>
    </header>
  );
});
