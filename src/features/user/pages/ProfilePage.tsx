/**
 * User profile page component.
 * Basic profile display for POC.
 */
import { MainLayout } from '@/components/templates/MainLayout';
import { Text } from '@/components/atoms/Text';
import { Button } from '@/components/atoms/Button';
import { Icon } from '@/components/atoms/Icon';
import { EmptyState } from '@/components/feedback/EmptyState';
import { useStore } from '@/store/store';
import { selectUser, selectIsAuthenticated } from '@/store/selectors';
import styles from './ProfilePage.module.css';

export function ProfilePage() {
  const user = useStore(selectUser);
  const isAuthenticated = useStore(selectIsAuthenticated);

  if (!isAuthenticated || !user) {
    return (
      <MainLayout headerProps={{ title: 'Profile' }}>
        <EmptyState
          icon="user"
          title="Not signed in"
          description="Sign in to view your profile and orders"
          actionLabel="Sign In"
          onAction={() => {
            // Would navigate to login
            console.log('Navigate to login');
          }}
        />
      </MainLayout>
    );
  }

  return (
    <MainLayout headerProps={{ title: 'Profile' }}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.avatar}>
            {user.avatar ? (
              <img src={user.avatar} alt={user.firstName} className={styles.avatarImage} />
            ) : (
              <Icon name="user" size="xl" color="secondary" />
            )}
          </div>
          <Text variant="h3">
            {user.firstName} {user.lastName}
          </Text>
          <Text variant="body" color="secondary">
            {user.email}
          </Text>
        </div>

        <div className={styles.menuList}>
          <MenuItem icon="cart" label="Order History" />
          <MenuItem icon="heart" label="Wishlist" />
          <MenuItem icon="home" label="Addresses" />
          <MenuItem icon="user" label="Account Settings" />
        </div>

        <Button
          variant="ghost"
          fullWidth
          onClick={() => {
            // Would handle logout
            console.log('Logout');
          }}
        >
          Sign Out
        </Button>
      </div>
    </MainLayout>
  );
}

function MenuItem({ icon, label }: { icon: string; label: string }) {
  return (
    <button className={styles.menuItem}>
      <Icon name={icon as 'cart'} size="md" />
      <Text variant="body">{label}</Text>
      <Icon name="chevronRight" size="sm" color="tertiary" />
    </button>
  );
}
