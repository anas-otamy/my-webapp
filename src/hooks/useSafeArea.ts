/**
 * Safe area insets hook.
 * Provides device safe area values for notch and home indicator handling.
 */
import { useEffect } from 'react';
import { useStore } from '@/store/store';
import { selectSafeAreaInsets, selectIsInWebView } from '@/store/selectors';
import { flutterBridge } from '@/services/bridge/flutterBridge';
import { getSafeAreaInsets as getCssSafeAreaInsets } from '@/utils/platform';
import type { SafeAreaInsets } from '@/types/bridge.types';

export interface UseSafeAreaReturn extends SafeAreaInsets {
  /** CSS variable for top inset */
  topVar: string;
  /** CSS variable for bottom inset */
  bottomVar: string;
  /** CSS variable for left inset */
  leftVar: string;
  /** CSS variable for right inset */
  rightVar: string;
  /** Inline style object for padding */
  paddingStyle: React.CSSProperties;
}

/**
 * Hook for safe area insets.
 * Gets values from Flutter when in WebView, or from CSS env() otherwise.
 *
 * @example
 * const { top, bottom, paddingStyle } = useSafeArea();
 *
 * return <div style={paddingStyle}>Content</div>;
 */
export function useSafeArea(): UseSafeAreaReturn {
  const insets = useStore(selectSafeAreaInsets);
  const isInWebView = useStore(selectIsInWebView);

  useEffect(() => {
    const fetchInsets = async () => {
      const { setSafeAreaInsets } = useStore.getState();

      if (isInWebView) {
        // Get from Flutter
        const flutterInsets = await flutterBridge.getSafeAreaInsets();
        setSafeAreaInsets(flutterInsets);

        // Also set CSS variables
        document.documentElement.style.setProperty(
          '--safe-area-top',
          `${flutterInsets.top}px`
        );
        document.documentElement.style.setProperty(
          '--safe-area-bottom',
          `${flutterInsets.bottom}px`
        );
        document.documentElement.style.setProperty(
          '--safe-area-left',
          `${flutterInsets.left}px`
        );
        document.documentElement.style.setProperty(
          '--safe-area-right',
          `${flutterInsets.right}px`
        );
      } else {
        // Get from CSS environment variables
        const cssInsets = getCssSafeAreaInsets();
        setSafeAreaInsets(cssInsets);
      }
    };

    fetchInsets();

    // Listen for Flutter updates
    if (isInWebView) {
      const unsubscribe = flutterBridge.on<SafeAreaInsets>(
        'safeAreaInsets',
        (newInsets) => {
          useStore.getState().setSafeAreaInsets(newInsets);
        }
      );

      return unsubscribe;
    }
  }, [isInWebView]);

  return {
    ...insets,
    topVar: 'var(--safe-area-top, 0px)',
    bottomVar: 'var(--safe-area-bottom, 0px)',
    leftVar: 'var(--safe-area-left, 0px)',
    rightVar: 'var(--safe-area-right, 0px)',
    paddingStyle: {
      paddingTop: insets.top,
      paddingBottom: insets.bottom,
      paddingLeft: insets.left,
      paddingRight: insets.right,
    },
  };
}
