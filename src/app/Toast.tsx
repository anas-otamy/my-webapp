/**
 * Toast notification component.
 */
import { useEffect } from 'react';
import { Text } from '@/components/atoms/Text';
import { Icon, type IconName } from '@/components/atoms/Icon';
import type { Toast as ToastType } from '@/types/models.types';
import styles from './Toast.module.css';

interface ToastProps {
  toast: ToastType;
  onDismiss: () => void;
}

const iconMap: Record<ToastType['type'], IconName> = {
  success: 'check',
  error: 'x',
  warning: 'x',
  info: 'search',
};

export function Toast({ toast, onDismiss }: ToastProps) {
  useEffect(() => {
    if (toast.duration && toast.duration > 0) {
      const timer = setTimeout(onDismiss, toast.duration);
      return () => clearTimeout(timer);
    }
  }, [toast.duration, onDismiss]);

  return (
    <div className={`${styles.toast} ${styles[toast.type]}`} role="alert">
      <Icon name={iconMap[toast.type]} size="sm" />
      <Text variant="bodySmall">{toast.message}</Text>
      <button className={styles.dismiss} onClick={onDismiss} aria-label="Dismiss">
        <Icon name="x" size="xs" />
      </button>
    </div>
  );
}
