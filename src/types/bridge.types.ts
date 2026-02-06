/**
 * Flutter WebView bridge type definitions.
 * Defines the communication protocol between React and Flutter.
 */

/** Platform types */
export type Platform = 'ios' | 'android' | 'web';

/** Safe area insets from native device */
export interface SafeAreaInsets {
  top: number;
  bottom: number;
  left: number;
  right: number;
}

/** Haptic feedback types available on native */
export type HapticType =
  | 'light'
  | 'medium'
  | 'heavy'
  | 'selection'
  | 'success'
  | 'warning'
  | 'error';

/** Message types sent from React to Flutter */
export type BridgeMessageType =
  | 'ready'
  | 'navigate'
  | 'haptic'
  | 'share'
  | 'close'
  | 'getPlatform'
  | 'getSafeAreaInsets'
  | 'openExternalUrl'
  | 'showNativeDialog'
  | 'setStatusBarStyle'
  | 'analytics';

/** Message types received from Flutter */
export type FlutterMessageType =
  | 'platformInfo'
  | 'safeAreaInsets'
  | 'navigate'
  | 'userToken'
  | 'themeChange'
  | 'backPressed';

/** Base message structure for bridge communication */
export interface BridgeMessage<T = unknown> {
  id: string;
  type: BridgeMessageType | FlutterMessageType;
  payload: T;
  timestamp: number;
}

/** Navigate payload sent to Flutter */
export interface NavigatePayload {
  route: string;
  params?: Record<string, string>;
  replace?: boolean;
}

/** Share payload sent to Flutter */
export interface SharePayload {
  title?: string;
  text?: string;
  url?: string;
}

/** Native dialog payload */
export interface NativeDialogPayload {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
}

/** Status bar style options */
export type StatusBarStyle = 'light' | 'dark';

/** Analytics event payload */
export interface AnalyticsPayload {
  event: string;
  properties?: Record<string, unknown>;
}

/** Platform info received from Flutter */
export interface PlatformInfoPayload {
  platform: Platform;
  version: string;
  buildNumber: string;
  deviceId?: string;
}

/** Theme change payload from Flutter */
export interface ThemeChangePayload {
  isDarkMode: boolean;
}

/** Message handler function type */
export type MessageHandler<T = unknown> = (payload: T) => void;

/** Bridge response with optional error */
export interface BridgeResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

/** Window with Flutter bridge handlers */
export interface FlutterBridgeWindow extends Window {
  flutter_inappwebview?: {
    callHandler: (name: string, ...args: unknown[]) => Promise<unknown>;
  };
  FlutterChannel?: {
    postMessage: (message: string) => void;
  };
  handleFlutterMessage?: (message: string) => void;
}
