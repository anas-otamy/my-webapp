/**
 * Platform detection utility functions.
 * Helpers for detecting OS, browser, and device characteristics.
 */
import type { Platform } from '@/types/bridge.types';

/**
 * Detect platform from user agent.
 */
export function detectPlatform(): Platform {
  const ua = navigator.userAgent.toLowerCase();

  if (/iphone|ipad|ipod/.test(ua)) {
    return 'ios';
  }

  if (/android/.test(ua)) {
    return 'android';
  }

  return 'web';
}

/**
 * Check if running on iOS.
 */
export function isIOS(): boolean {
  return detectPlatform() === 'ios';
}

/**
 * Check if running on Android.
 */
export function isAndroid(): boolean {
  return detectPlatform() === 'android';
}

/**
 * Check if running on mobile device.
 */
export function isMobile(): boolean {
  return isIOS() || isAndroid();
}

/**
 * Check if device supports touch.
 */
export function isTouchDevice(): boolean {
  return (
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0
  );
}

/**
 * Check if running in standalone mode (PWA).
 */
export function isStandalone(): boolean {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    // iOS Safari specific
    ('standalone' in navigator && (navigator as { standalone?: boolean }).standalone === true)
  );
}

/**
 * Check if device has a notch (approximation).
 */
export function hasNotch(): boolean {
  // Check using CSS environment variables
  const root = document.documentElement;
  const safeAreaTop = getComputedStyle(root).getPropertyValue('--safe-area-top');

  if (safeAreaTop && parseFloat(safeAreaTop) > 20) {
    return true;
  }

  // Fallback: check for common notch devices by screen dimensions
  const { width, height } = window.screen;
  const ratio = Math.max(width, height) / Math.min(width, height);

  // Modern phones with notches typically have aspect ratio > 2
  return ratio > 2 && isMobile();
}

/**
 * Get device pixel ratio.
 */
export function getDevicePixelRatio(): number {
  return window.devicePixelRatio || 1;
}

/**
 * Check if device prefers reduced motion.
 */
export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Check if device prefers dark color scheme.
 */
export function prefersDarkColorScheme(): boolean {
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

/**
 * Get viewport dimensions.
 */
export function getViewportSize(): { width: number; height: number } {
  return {
    width: window.innerWidth,
    height: window.innerHeight,
  };
}

/**
 * Check if device is in landscape orientation.
 */
export function isLandscape(): boolean {
  return window.innerWidth > window.innerHeight;
}

/**
 * Get safe area insets from CSS environment variables.
 */
export function getSafeAreaInsets(): {
  top: number;
  bottom: number;
  left: number;
  right: number;
} {
  const style = getComputedStyle(document.documentElement);

  const parseValue = (prop: string): number => {
    const value = style.getPropertyValue(prop);
    return parseFloat(value) || 0;
  };

  return {
    top: parseValue('--safe-area-top'),
    bottom: parseValue('--safe-area-bottom'),
    left: parseValue('--safe-area-left'),
    right: parseValue('--safe-area-right'),
  };
}
