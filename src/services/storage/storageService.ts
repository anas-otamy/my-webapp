/**
 * Storage service abstraction.
 * Provides a consistent interface for localStorage with type safety and error handling.
 */

/** Storage options */
interface StorageOptions {
  /** Key prefix for namespacing */
  prefix?: string;
  /** Storage backend (defaults to localStorage) */
  storage?: Storage;
}

/** Storage item with metadata */
interface StorageItem<T> {
  value: T;
  expiresAt?: number;
  createdAt: number;
}

/**
 * Creates a type-safe storage service.
 */
function createStorageService(options: StorageOptions = {}) {
  const { prefix = 'app_', storage = localStorage } = options;

  /** Build prefixed key */
  const buildKey = (key: string): string => `${prefix}${key}`;

  /** Check if storage is available */
  const isAvailable = (): boolean => {
    try {
      const testKey = buildKey('__storage_test__');
      storage.setItem(testKey, 'test');
      storage.removeItem(testKey);
      return true;
    } catch {
      return false;
    }
  };

  /** Get item from storage */
  const get = <T>(key: string): T | null => {
    try {
      const item = storage.getItem(buildKey(key));
      if (!item) return null;

      const parsed: StorageItem<T> = JSON.parse(item);

      // Check expiration
      if (parsed.expiresAt && Date.now() > parsed.expiresAt) {
        remove(key);
        return null;
      }

      return parsed.value;
    } catch {
      return null;
    }
  };

  /** Set item in storage */
  const set = <T>(key: string, value: T, ttlMs?: number): boolean => {
    try {
      const item: StorageItem<T> = {
        value,
        createdAt: Date.now(),
        expiresAt: ttlMs ? Date.now() + ttlMs : undefined,
      };
      storage.setItem(buildKey(key), JSON.stringify(item));
      return true;
    } catch (error) {
      console.error('[StorageService] Failed to set item:', error);
      return false;
    }
  };

  /** Remove item from storage */
  const remove = (key: string): boolean => {
    try {
      storage.removeItem(buildKey(key));
      return true;
    } catch {
      return false;
    }
  };

  /** Clear all items with prefix */
  const clear = (): boolean => {
    try {
      const keysToRemove: string[] = [];
      for (let i = 0; i < storage.length; i++) {
        const key = storage.key(i);
        if (key?.startsWith(prefix)) {
          keysToRemove.push(key);
        }
      }
      keysToRemove.forEach((key) => storage.removeItem(key));
      return true;
    } catch {
      return false;
    }
  };

  /** Get all keys with prefix */
  const keys = (): string[] => {
    const result: string[] = [];
    try {
      for (let i = 0; i < storage.length; i++) {
        const key = storage.key(i);
        if (key?.startsWith(prefix)) {
          result.push(key.slice(prefix.length));
        }
      }
    } catch {
      // Ignore errors
    }
    return result;
  };

  /** Check if key exists */
  const has = (key: string): boolean => {
    return get(key) !== null;
  };

  /** Get item with default value */
  const getOrDefault = <T>(key: string, defaultValue: T): T => {
    const value = get<T>(key);
    return value ?? defaultValue;
  };

  /** Update item (merge with existing) */
  const update = <T extends object>(key: string, updates: Partial<T>): boolean => {
    const existing = get<T>(key);
    if (!existing) return false;

    return set(key, { ...existing, ...updates });
  };

  return {
    isAvailable,
    get,
    set,
    remove,
    clear,
    keys,
    has,
    getOrDefault,
    update,
  };
}

/** Default storage service instance */
export const storageService = createStorageService({
  prefix: 'marketplace_',
});

/** Session storage instance */
export const sessionStorageService = createStorageService({
  prefix: 'marketplace_',
  storage: sessionStorage,
});
