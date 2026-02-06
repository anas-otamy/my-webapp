/**
 * Flutter bridge hook.
 * Provides easy access to Flutter WebView communication.
 */
import { useCallback, useEffect } from 'react';
import { flutterBridge } from '@/services/bridge/flutterBridge';
import { useStore } from '@/store/store';
import type {
  HapticType,
  NavigatePayload,
  SharePayload,
  FlutterMessageType,
  MessageHandler,
} from '@/types/bridge.types';

export interface UseFlutterBridgeReturn {
  /** Whether running in Flutter WebView */
  isInFlutter: boolean;
  /** Trigger haptic feedback */
  haptic: (type?: HapticType) => void;
  /** Navigate to native Flutter screen */
  navigateToNative: (payload: NavigatePayload) => void;
  /** Share content */
  share: (payload: SharePayload) => Promise<boolean>;
  /** Close WebView */
  close: () => void;
  /** Subscribe to Flutter messages */
  subscribe: <T>(type: FlutterMessageType, handler: MessageHandler<T>) => () => void;
  /** Track analytics event */
  trackEvent: (event: string, properties?: Record<string, unknown>) => void;
}

/**
 * Hook for Flutter WebView communication.
 * Automatically signals ready state on mount.
 *
 * @example
 * const { haptic, navigateToNative, share } = useFlutterBridge();
 *
 * // Trigger haptic feedback
 * haptic('success');
 *
 * // Navigate to native screen
 * navigateToNative({ route: '/settings' });
 */
export function useFlutterBridge(): UseFlutterBridgeReturn {
  const isInWebView = useStore((s) => s.isInWebView);

  // Signal ready on mount
  useEffect(() => {
    if (isInWebView) {
      flutterBridge.signalReady();
    }
  }, [isInWebView]);

  const haptic = useCallback((type: HapticType = 'light') => {
    flutterBridge.triggerHaptic(type);
  }, []);

  const navigateToNative = useCallback((payload: NavigatePayload) => {
    flutterBridge.navigateToNative(payload);
  }, []);

  const share = useCallback(async (payload: SharePayload): Promise<boolean> => {
    const result = await flutterBridge.share(payload);
    return result.success;
  }, []);

  const close = useCallback(() => {
    flutterBridge.close();
  }, []);

  const subscribe = useCallback(
    <T>(type: FlutterMessageType, handler: MessageHandler<T>) => {
      return flutterBridge.on(type, handler);
    },
    []
  );

  const trackEvent = useCallback(
    (event: string, properties?: Record<string, unknown>) => {
      flutterBridge.trackEvent(event, properties);
    },
    []
  );

  return {
    isInFlutter: isInWebView,
    haptic,
    navigateToNative,
    share,
    close,
    subscribe,
    trackEvent,
  };
}
