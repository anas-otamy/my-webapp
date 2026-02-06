/**
 * Shopping cart page component.
 */
import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '@/components/templates/MainLayout';
import { CartItem as CartItemComponent } from '@/components/molecules/CartItem';
import { CartSummary } from '@/components/organisms/CartSummary';
import { EmptyState } from '@/components/feedback/EmptyState';
import { Text } from '@/components/atoms/Text';
import { Button } from '@/components/atoms/Button';
import { useCart } from '../hooks/useCart';
import { ROUTES, routeHelpers } from '@/constants/routes';
import type { CartItem } from '@/types/models.types';
import styles from './CartPage.module.css';

export function CartPage() {
  const navigate = useNavigate();
  const { items, isEmpty, updateQuantity, removeFromCart, clearCart } = useCart();

  const handleItemPress = useCallback(
    (item: CartItem) => {
      navigate(routeHelpers.productDetail(item.product.id));
    },
    [navigate]
  );

  const handleCheckout = useCallback(() => {
    navigate(ROUTES.CHECKOUT);
  }, [navigate]);

  const handleContinueShopping = useCallback(() => {
    navigate(ROUTES.HOME);
  }, [navigate]);

  if (isEmpty) {
    return (
      <MainLayout headerProps={{ title: 'Cart' }}>
        <EmptyState
          icon="cart"
          title="Your cart is empty"
          description="Add some products to get started"
          actionLabel="Browse Products"
          onAction={handleContinueShopping}
        />
      </MainLayout>
    );
  }

  return (
    <MainLayout headerProps={{ title: 'Cart' }}>
      <div className={styles.container}>
        <div className={styles.header}>
          <Text variant="bodySmall" color="secondary">
            {items.length} {items.length === 1 ? 'item' : 'items'}
          </Text>
          <Button variant="ghost" size="sm" onClick={clearCart}>
            Clear All
          </Button>
        </div>

        <div className={styles.items}>
          {items.map((item) => (
            <CartItemComponent
              key={item.id}
              item={item}
              onUpdateQuantity={updateQuantity}
              onRemove={removeFromCart}
              onPress={handleItemPress}
            />
          ))}
        </div>

        <CartSummary onCheckout={handleCheckout} />
      </div>
    </MainLayout>
  );
}
