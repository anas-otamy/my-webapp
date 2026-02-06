/**
 * Root application component.
 * Sets up routing, providers, and platform initialization.
 */
import { useEffect } from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from './routes';
import { AppProviders } from './AppProviders';
import { usePlatform } from '@/hooks/usePlatform';
import { useSafeArea } from '@/hooks/useSafeArea';
import { useStore } from '@/store/store';
import { selectIsDarkMode, selectToasts } from '@/store/selectors';
import { Toast } from './Toast';

export function App() {
  // Initialize platform detection
  const { platform } = usePlatform();

  // Initialize safe area handling
  useSafeArea();

  // Theme handling
  const isDarkMode = useStore(selectIsDarkMode);

  // Toast notifications
  const toasts = useStore(selectToasts);
  const removeToast = useStore((s) => s.removeToast);

  // Apply theme and platform data attributes
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
    document.documentElement.setAttribute('data-platform', platform);
  }, [isDarkMode, platform]);

  return (
    <AppProviders>
      <RouterProvider router={router} />

      {/* Toast container */}
      <div className="toast-container">
        {toasts.map((toast) => (
          <Toast key={toast.id} toast={toast} onDismiss={() => removeToast(toast.id)} />
        ))}
      </div>
    </AppProviders>
  );
}
