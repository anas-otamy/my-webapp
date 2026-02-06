/**
 * Product detail page component.
 * Displays full product information with add to cart.
 */
import { useState, useCallback, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FullscreenLayout } from '@/components/templates/FullscreenLayout';
import { Image } from '@/components/atoms/Image';
import { Text } from '@/components/atoms/Text';
import { Button } from '@/components/atoms/Button';
import { Icon } from '@/components/atoms/Icon';
import { PriceDisplay } from '@/components/molecules/PriceDisplay';
import { QuantitySelector } from '@/components/molecules/QuantitySelector';
import { LoadingScreen } from '@/components/feedback/LoadingScreen';
import { ErrorScreen } from '@/components/feedback/ErrorScreen';
import { useProductDetail } from '../hooks/useProducts';
import { useStore } from '@/store/store';
import { selectIsInCart } from '@/store/selectors';
import { ROUTES } from '@/constants/routes';
import styles from './ProductDetailPage.module.css';

export function ProductDetailPage() {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const { product, isLoading, error, fetchProduct } = useProductDetail(productId);
  const [quantity, setQuantity] = useState(1);

  const isInCartSelector = useMemo(() => selectIsInCart(productId || ''), [productId]);
  const isInCart = useStore(isInCartSelector);

  const handleBack = useCallback(() => {
    navigate(-1);
  }, [navigate]);

  const handleAddToCart = useCallback(() => {
    if (!product) return;

    useStore.getState().addToCart(product, quantity);
    useStore.getState().addToast({
      type: 'success',
      message: `${product.name} added to cart`,
    });
  }, [product, quantity]);

  const handleGoToCart = useCallback(() => {
    navigate(ROUTES.CART);
  }, [navigate]);

  if (isLoading) {
    return (
      <FullscreenLayout showBack onBack={handleBack}>
        <LoadingScreen message="Loading product..." />
      </FullscreenLayout>
    );
  }

  if (error || !product) {
    return (
      <FullscreenLayout showBack onBack={handleBack}>
        <ErrorScreen
          title="Product not found"
          message={error || 'The product you are looking for does not exist.'}
          onRetry={() => productId && fetchProduct(productId)}
          onBack={handleBack}
        />
      </FullscreenLayout>
    );
  }

  const primaryImage = product.images.find((img) => img.isPrimary) || product.images[0];

  return (
    <FullscreenLayout showBack onBack={handleBack} padded={false}>
      <div className={styles.container}>
        <div className={styles.imageSection}>
          <Image
            src={primaryImage?.url}
            alt={primaryImage?.alt || product.name}
            aspectRatio="square"
            className={styles.image}
          />
        </div>

        <div className={styles.content}>
          <Text variant="bodySmall" color="secondary" className={styles.category}>
            {product.category.name}
          </Text>

          <Text variant="h2" className={styles.name}>
            {product.name}
          </Text>

          <div className={styles.rating}>
            <Icon name="starFilled" size="sm" />
            <Text variant="body">
              {product.rating.toFixed(1)} ({product.reviewCount} reviews)
            </Text>
          </div>

          <PriceDisplay
            price={product.price}
            compareAtPrice={product.compareAtPrice}
            currency={product.currency}
            size="lg"
            className={styles.price}
          />

          <Text variant="body" color="secondary" className={styles.description}>
            {product.description}
          </Text>

          {product.inStock && (
            <div className={styles.quantityRow}>
              <Text variant="label">Quantity</Text>
              <QuantitySelector
                value={quantity}
                onChange={setQuantity}
                min={1}
                max={product.stockQuantity || 10}
              />
            </div>
          )}

          <div className={styles.actions}>
            {product.inStock ? (
              <>
                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  onClick={handleAddToCart}
                  leftIcon={<Icon name="cart" size="sm" />}
                >
                  Add to Cart
                </Button>
                {isInCart && (
                  <Button variant="secondary" size="lg" fullWidth onClick={handleGoToCart}>
                    View Cart
                  </Button>
                )}
              </>
            ) : (
              <Button variant="secondary" size="lg" fullWidth disabled>
                Out of Stock
              </Button>
            )}
          </div>
        </div>
      </div>
    </FullscreenLayout>
  );
}
