/**
 * Flutter WebView communication bridge.
 * Handles bi-directional messaging between React and Flutter.
 */
import type {
  Platform,
  SafeAreaInsets,
  HapticType,
  BridgeMessage,
  BridgeMessageType,
  FlutterMessageType,
  NavigatePayload,
  SharePayload,
  NativeDialogPayload,
  StatusBarStyle,
  AnalyticsPayload,
  PlatformInfoPayload,
  MessageHandler,
  BridgeResponse,
  FlutterBridgeWindow,
} from '@/types/bridge.types';
import { FEATURE_FLAGS } from '@/constants/config';

type AnyMessageHandler = MessageHandler<unknown>;

/** Pending response handlers */
interface PendingResponse {
  resolve: (value: unknown) => void;
  reject: (error: Error) => void;
  timeout: ReturnType<typeof setTimeout>;
}

/**
 * Creates the Flutter bridge service.
 */
function createFlutterBridge() {
  const messageHandlers = new Map<FlutterMessageType, Set<AnyMessageHandler>>();
  const pendingResponses = new Map<string, PendingResponse>();
  let messageIdCounter = 0;
  const MESSAGE_TIMEOUT = 10000;

  /** Generate unique message ID */
  const generateMessageId = (): string => {
    return `msg_${++messageIdCounter}_${Date.now()}`;
  };

  /** Get typed window */
  const getWindow = (): FlutterBridgeWindow => {
    return window as FlutterBridgeWindow;
  };

  /** Check if running inside Flutter WebView */
  const isInFlutter = (): boolean => {
    const win = getWindow();
    return !!(
      win.flutter_inappwebview?.callHandler ||
      win.FlutterChannel?.postMessage
    );
  };

  /** Post message to Flutter (fire-and-forget) */
  const postMessage = (type: BridgeMessageType, payload: unknown = {}): void => {
    const win = getWindow();
    const message: BridgeMessage = {
      id: generateMessageId(),
      type,
      payload,
      timestamp: Date.now(),
    };

    const messageStr = JSON.stringify(message);

    if (win.flutter_inappwebview?.callHandler) {
      win.flutter_inappwebview.callHandler('messageHandler', messageStr);
    } else if (win.FlutterChannel?.postMessage) {
      win.FlutterChannel.postMessage(messageStr);
    } else if (FEATURE_FLAGS.DEBUG_MODE) {
      console.log('[FlutterBridge] Message (not in WebView):', message);
    }
  };

  /** Send message and await response */
  const sendMessage = <T = unknown>(
    type: BridgeMessageType,
    payload: unknown = {}
  ): Promise<BridgeResponse<T>> => {
    return new Promise((resolve, reject) => {
      const messageId = generateMessageId();
      const message: BridgeMessage = {
        id: messageId,
        type,
        payload,
        timestamp: Date.now(),
      };

      // Set up timeout
      const timeout = setTimeout(() => {
        pendingResponses.delete(messageId);
        reject(new Error(`Bridge message timeout: ${type}`));
      }, MESSAGE_TIMEOUT);

      // Store pending response handler
      pendingResponses.set(messageId, {
        resolve: (value) => resolve(value as BridgeResponse<T>),
        reject,
        timeout,
      });

      const messageStr = JSON.stringify(message);
      const win = getWindow();

      if (win.flutter_inappwebview?.callHandler) {
        win.flutter_inappwebview.callHandler('messageHandler', messageStr);
      } else if (win.FlutterChannel?.postMessage) {
        win.FlutterChannel.postMessage(messageStr);
      } else {
        // Not in WebView, resolve with mock response
        clearTimeout(timeout);
        pendingResponses.delete(messageId);
        resolve({ success: false, error: 'Not in WebView' });
      }
    });
  };

  /** Subscribe to Flutter messages */
  const on = <T = unknown>(
    type: FlutterMessageType,
    handler: MessageHandler<T>
  ): (() => void) => {
    if (!messageHandlers.has(type)) {
      messageHandlers.set(type, new Set());
    }
    messageHandlers.get(type)!.add(handler as AnyMessageHandler);

    // Return unsubscribe function
    return () => {
      messageHandlers.get(type)?.delete(handler as AnyMessageHandler);
    };
  };

  /** Handle incoming message from Flutter */
  const handleMessage = (messageStr: string): void => {
    try {
      const message: BridgeMessage = JSON.parse(messageStr);

      // Check if this is a response to a pending request
      if (message.id && pendingResponses.has(message.id)) {
        const pending = pendingResponses.get(message.id)!;
        clearTimeout(pending.timeout);
        pendingResponses.delete(message.id);
        pending.resolve(message.payload);
        return;
      }

      // Handle as event
      const type = message.type as FlutterMessageType;
      const handlers = messageHandlers.get(type);
      if (handlers) {
        handlers.forEach((handler) => handler(message.payload));
      }
    } catch (error) {
      console.error('[FlutterBridge] Failed to parse message:', error);
    }
  };

  // Expose handler to window for Flutter to call
  const win = getWindow();
  win.handleFlutterMessage = handleMessage;

  return {
    /** Check if running in Flutter WebView */
    isInFlutter,

    /** Send message and await response */
    sendMessage,

    /** Post message without waiting for response */
    postMessage,

    /** Subscribe to messages from Flutter */
    on,

    /** Get platform info from Flutter */
    getPlatform: async (): Promise<Platform> => {
      if (!isInFlutter()) {
        // Detect from user agent
        const ua = navigator.userAgent.toLowerCase();
        if (/iphone|ipad|ipod/.test(ua)) return 'ios';
        if (/android/.test(ua)) return 'android';
        return 'web';
      }

      const response = await sendMessage<PlatformInfoPayload>('getPlatform');
      return response.data?.platform || 'web';
    },

    /** Get safe area insets from Flutter */
    getSafeAreaInsets: async (): Promise<SafeAreaInsets> => {
      if (!isInFlutter()) {
        return { top: 0, bottom: 0, left: 0, right: 0 };
      }

      const response = await sendMessage<SafeAreaInsets>('getSafeAreaInsets');
      return response.data || { top: 0, bottom: 0, left: 0, right: 0 };
    },

    /** Trigger haptic feedback */
    triggerHaptic: (type: HapticType): void => {
      if (!FEATURE_FLAGS.ENABLE_HAPTIC_FEEDBACK) return;
      postMessage('haptic', { type });
    },

    /** Navigate to native Flutter screen */
    navigateToNative: (payload: NavigatePayload): void => {
      postMessage('navigate', payload);
    },

    /** Share content using native share sheet */
    share: async (payload: SharePayload): Promise<BridgeResponse> => {
      if (!isInFlutter()) {
        // Use Web Share API if available
        if (navigator.share) {
          try {
            await navigator.share(payload);
            return { success: true };
          } catch {
            return { success: false, error: 'Share cancelled' };
          }
        }
        return { success: false, error: 'Share not available' };
      }
      return sendMessage('share', payload);
    },

    /** Show native dialog */
    showNativeDialog: (payload: NativeDialogPayload): Promise<BridgeResponse<boolean>> => {
      return sendMessage<boolean>('showNativeDialog', payload);
    },

    /** Set status bar style */
    setStatusBarStyle: (style: StatusBarStyle): void => {
      postMessage('setStatusBarStyle', { style });
    },

    /** Track analytics event */
    trackEvent: (event: string, properties?: Record<string, unknown>): void => {
      const payload: AnalyticsPayload = { event, properties };
      postMessage('analytics', payload);
    },

    /** Signal that web app is ready */
    signalReady: (): void => {
      postMessage('ready');
    },

    /** Close WebView */
    close: (): void => {
      postMessage('close');
    },

    /** Open URL in external browser */
    openExternalUrl: (url: string): void => {
      postMessage('openExternalUrl', { url });
    },
  };
}

/** Singleton Flutter bridge instance */
export const flutterBridge = createFlutterBridge();
