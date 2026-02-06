/**
 * Platform detection hook.
 * Provides current platform and platform-specific utilities.
 */
import { useEffect } from 'react';
import { useStore } from '@/store/store';
import { selectPlatform, selectIsInWebView } from '@/store/selectors';
import { detectPlatform, isMobile, isTouchDevice } from '@/utils/platform';
import { flutterBridge } from '@/services/bridge/flutterBridge';
import type { Platform } from '@/types/bridge.types';

export interface UsePlatformReturn {
  /** Current platform (ios, android, web) */
  platform: Platform;
  /** Whether running inside Flutter WebView */
  isInWebView: boolean;
  /** Whether running on mobile device */
  isMobile: boolean;
  /** Whether device supports touch */
  isTouch: boolean;
  /** Whether platform is iOS */
  isIOS: boolean;
  /** Whether platform is Android */
  isAndroid: boolean;
  /** Whether platform is web */
  isWeb: boolean;
}

/**
 * Hook for platform detection and utilities.
 * Automatically detects platform on mount and updates store.
 *
 * @example
 * const { platform, isIOS, isMobile } = usePlatform();
 */
export function usePlatform(): UsePlatformReturn {
  const platform = useStore(selectPlatform);
  const isInWebView = useStore(selectIsInWebView);

  useEffect(() => {
    const detectAndSetPlatform = async () => {
      const { setPlatform, setIsInWebView } = useStore.getState();

      // Check if in WebView
      const inFlutter = flutterBridge.isInFlutter();
      setIsInWebView(inFlutter);

      let detectedPlatform: Platform;
      if (inFlutter) {
        // Get platform from Flutter
        detectedPlatform = await flutterBridge.getPlatform();
      } else {
        // Detect from user agent
        detectedPlatform = detectPlatform();
      }
      setPlatform(detectedPlatform);

      // Set data attributes for CSS targeting
      document.documentElement.setAttribute('data-platform', detectedPlatform);
      document.documentElement.setAttribute(
        'data-in-webview',
        String(inFlutter)
      );
    };

    detectAndSetPlatform();
  }, []);

  return {
    platform,
    isInWebView,
    isMobile: isMobile(),
    isTouch: isTouchDevice(),
    isIOS: platform === 'ios',
    isAndroid: platform === 'android',
    isWeb: platform === 'web',
  };
}
