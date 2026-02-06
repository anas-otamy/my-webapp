/**
 * Bottom navigation component for main app navigation.
 *
 * @example
 * <BottomNavigation activeRoute="/products" />
 */
import { memo, type HTMLAttributes } from 'react';
import { Link, useLocation } from 'react-router-dom';
import clsx from 'clsx';
import { Icon, type IconName } from '@/components/atoms/Icon';
import { Text } from '@/components/atoms/Text';
import { Badge } from '@/components/atoms/Badge';
import { useStore } from '@/store/store';
import { selectCartItemCount } from '@/store/selectors';
import { ROUTES } from '@/constants/routes';
import styles from './BottomNavigation.module.css';

interface NavItem {
  path: string;
  label: string;
  icon: IconName;
  activeIcon?: IconName;
  badge?: number;
}

export interface BottomNavigationProps extends HTMLAttributes<HTMLElement> {
  /** Override active route detection */
  activeRoute?: string;
}

export const BottomNavigation = memo(function BottomNavigation({
  activeRoute,
  className,
  ...props
}: BottomNavigationProps) {
  const location = useLocation();
  const cartItemCount = useStore(selectCartItemCount);

  const currentPath = activeRoute || location.pathname;

  const navItems: NavItem[] = [
    {
      path: ROUTES.HOME,
      label: 'Home',
      icon: 'home',
    },
    {
      path: ROUTES.SEARCH,
      label: 'Search',
      icon: 'search',
    },
    {
      path: ROUTES.CART,
      label: 'Cart',
      icon: 'cart',
      badge: cartItemCount,
    },
    {
      path: ROUTES.USER_PROFILE,
      label: 'Profile',
      icon: 'user',
    },
  ];

  const isActive = (path: string) => {
    if (path === ROUTES.HOME) {
      return currentPath === path || currentPath === ROUTES.PRODUCTS;
    }
    return currentPath.startsWith(path);
  };

  return (
    <nav className={clsx(styles.nav, 'bottom-nav', className)} {...props}>
      {navItems.map((item) => {
        const active = isActive(item.path);
        return (
          <Link
            key={item.path}
            to={item.path}
            className={clsx(styles.item, active && styles.active)}
            aria-current={active ? 'page' : undefined}
          >
            <div className={styles.iconWrapper}>
              <Icon
                name={active && item.activeIcon ? item.activeIcon : item.icon}
                size="md"
              />
              {item.badge !== undefined && item.badge > 0 && (
                <Badge count={item.badge} className={styles.badge} />
              )}
            </div>
            <Text variant="caption" className={styles.label}>
              {item.label}
            </Text>
          </Link>
        );
      })}
    </nav>
  );
});
