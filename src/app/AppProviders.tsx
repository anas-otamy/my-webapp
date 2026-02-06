/**
 * Application context providers wrapper.
 * Centralizes all providers for cleaner App component.
 */
import { type ReactNode } from 'react';

interface AppProvidersProps {
  children: ReactNode;
}

/**
 * Wraps the application with required context providers.
 * Add additional providers here as needed (theme, auth, etc.)
 */
export function AppProviders({ children }: AppProvidersProps) {
  // Currently no additional providers needed beyond RouterProvider
  // Zustand store doesn't require a provider
  return <>{children}</>;
}
