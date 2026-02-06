/**
 * Checkout success page component.
 */
import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { FullscreenLayout } from '@/components/templates/FullscreenLayout';
import { Text } from '@/components/atoms/Text';
import { Button } from '@/components/atoms/Button';
import { Icon } from '@/components/atoms/Icon';
import { ROUTES } from '@/constants/routes';
import styles from './CheckoutSuccessPage.module.css';

export function CheckoutSuccessPage() {
  const navigate = useNavigate();

  const handleContinueShopping = useCallback(() => {
    navigate(ROUTES.HOME);
  }, [navigate]);

  return (
    <FullscreenLayout padded>
      <div className={styles.container}>
        <div className={styles.iconWrapper}>
          <Icon name="check" size="xl" color="success" />
        </div>

        <Text variant="h2" align="center">
          Order Placed!
        </Text>

        <Text variant="body" color="secondary" align="center" className={styles.message}>
          Thank you for your order. You will receive a confirmation email shortly.
        </Text>

        <div className={styles.orderInfo}>
          <Text variant="bodySmall" color="secondary">
            Order Number
          </Text>
          <Text variant="h4">
            #{Math.random().toString(36).substring(2, 10).toUpperCase()}
          </Text>
        </div>

        <Button
          variant="primary"
          size="lg"
          fullWidth
          onClick={handleContinueShopping}
          className={styles.continueButton}
        >
          Continue Shopping
        </Button>
      </div>
    </FullscreenLayout>
  );
}
