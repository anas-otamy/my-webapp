/**
 * Checkout page component.
 * Basic checkout flow for POC.
 */
import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { FullscreenLayout } from '@/components/templates/FullscreenLayout';
import { Text } from '@/components/atoms/Text';
import { Button } from '@/components/atoms/Button';
import { CartSummary } from '@/components/organisms/CartSummary';
import { EmptyState } from '@/components/feedback/EmptyState';
import { useCart } from '@/features/cart/hooks/useCart';
import { ROUTES } from '@/constants/routes';
import styles from './CheckoutPage.module.css';

export function CheckoutPage() {
  const navigate = useNavigate();
  const { items, isEmpty, clearCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleBack = useCallback(() => {
    navigate(ROUTES.CART);
  }, [navigate]);

  const handlePlaceOrder = useCallback(async () => {
    setIsProcessing(true);

    // Simulate order processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    clearCart();
    navigate(ROUTES.CHECKOUT_SUCCESS);
  }, [clearCart, navigate]);

  if (isEmpty) {
    return (
      <FullscreenLayout title="Checkout" showBack onBack={handleBack}>
        <EmptyState
          icon="cart"
          title="Nothing to checkout"
          description="Add items to your cart first"
          actionLabel="Browse Products"
          onAction={() => navigate(ROUTES.HOME)}
        />
      </FullscreenLayout>
    );
  }

  return (
    <FullscreenLayout title="Checkout" showBack onBack={handleBack}>
      <div className={styles.container}>
        <section className={styles.section}>
          <Text variant="h4" className={styles.sectionTitle}>
            Order Summary
          </Text>
          <div className={styles.itemList}>
            {items.map((item) => (
              <div key={item.id} className={styles.item}>
                <Text variant="body">{item.product.name}</Text>
                <Text variant="bodySmall" color="secondary">
                  Qty: {item.quantity}
                </Text>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <Text variant="h4" className={styles.sectionTitle}>
            Shipping
          </Text>
          <div className={styles.placeholder}>
            <Text variant="body" color="secondary">
              Shipping address form would go here
            </Text>
          </div>
        </section>

        <section className={styles.section}>
          <Text variant="h4" className={styles.sectionTitle}>
            Payment
          </Text>
          <div className={styles.placeholder}>
            <Text variant="body" color="secondary">
              Payment method selection would go here
            </Text>
          </div>
        </section>

        <CartSummary showDetails={false} />

        <Button
          variant="primary"
          size="lg"
          fullWidth
          loading={isProcessing}
          onClick={handlePlaceOrder}
          className={styles.placeOrderButton}
        >
          Place Order
        </Button>
      </div>
    </FullscreenLayout>
  );
}
