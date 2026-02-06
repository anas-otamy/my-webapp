/**
 * Network status hook.
 * Monitors online/offline state with automatic updates.
 */
import { useState, useEffect, useCallback } from 'react';

export interface UseNetworkStatusReturn {
  /** Whether the device is online */
  isOnline: boolean;
  /** Whether the device is offline */
  isOffline: boolean;
  /** Manually check network status */
  checkConnection: () => Promise<boolean>;
}

/**
 * Hook for monitoring network connectivity.
 * Updates automatically when connection state changes.
 *
 * @example
 * const { isOnline, isOffline } = useNetworkStatus();
 *
 * if (isOffline) {
 *   return <OfflineBanner />;
 * }
 */
export function useNetworkStatus(): UseNetworkStatusReturn {
  const [isOnline, setIsOnline] = useState(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const checkConnection = useCallback(async (): Promise<boolean> => {
    // navigator.onLine can be unreliable, try a real request
    if (!navigator.onLine) {
      setIsOnline(false);
      return false;
    }

    try {
      // Try to fetch a small resource
      const response = await fetch('/favicon.ico', {
        method: 'HEAD',
        cache: 'no-store',
      });
      const online = response.ok;
      setIsOnline(online);
      return online;
    } catch {
      setIsOnline(false);
      return false;
    }
  }, []);

  return {
    isOnline,
    isOffline: !isOnline,
    checkConnection,
  };
}
