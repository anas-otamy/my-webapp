/**
 * Type-safe API client with interceptors.
 * Handles authentication, error handling, and request/response transformation.
 */
import { API_CONFIG } from '@/constants/config';
import type { ApiError } from '@/types/models.types';

/** HTTP methods */
type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

/** Request configuration */
interface RequestConfig {
  headers?: Record<string, string>;
  params?: Record<string, string | number | boolean | undefined>;
  timeout?: number;
  signal?: AbortSignal;
}

/** API response wrapper */
interface ApiResponse<T> {
  data: T;
  status: number;
  headers: Headers;
}

/** Request interceptor */
type RequestInterceptor = (config: {
  url: string;
  options: RequestInit;
}) => { url: string; options: RequestInit } | Promise<{ url: string; options: RequestInit }>;

/** Response interceptor */
type ResponseInterceptor = (response: Response) => Response | Promise<Response>;

/** Error interceptor */
type ErrorInterceptor = (error: ApiClientError) => void | Promise<void>;

/** Custom error class for API errors */
export class ApiClientError extends Error {
  status: number;
  code: string;
  details?: Record<string, string>;

  constructor(
    message: string,
    status: number,
    code: string,
    details?: Record<string, string>
  ) {
    super(message);
    this.name = 'ApiClientError';
    this.status = status;
    this.code = code;
    this.details = details;
  }

  static fromApiError(error: ApiError, status: number): ApiClientError {
    return new ApiClientError(error.message, status, error.code, error.details);
  }
}

/**
 * Creates a type-safe API client with interceptors.
 */
function createApiClient() {
  const baseUrl = API_CONFIG.BASE_URL;
  const defaultTimeout = API_CONFIG.TIMEOUT;

  const requestInterceptors: RequestInterceptor[] = [];
  const responseInterceptors: ResponseInterceptor[] = [];
  const errorInterceptors: ErrorInterceptor[] = [];

  /** Build URL with query params */
  const buildUrl = (
    endpoint: string,
    params?: Record<string, string | number | boolean | undefined>
  ): string => {
    const url = new URL(endpoint, baseUrl.startsWith('http') ? baseUrl : window.location.origin + baseUrl);

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          url.searchParams.append(key, String(value));
        }
      });
    }

    return url.toString();
  };

  /** Execute request with interceptors */
  const executeRequest = async <T>(
    method: HttpMethod,
    endpoint: string,
    data?: unknown,
    config?: RequestConfig
  ): Promise<ApiResponse<T>> => {
    let url = buildUrl(endpoint, config?.params);

    let options: RequestInit = {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...config?.headers,
      },
      signal: config?.signal,
    };

    if (data && method !== 'GET') {
      options.body = JSON.stringify(data);
    }

    // Apply request interceptors
    for (const interceptor of requestInterceptors) {
      const result = await interceptor({ url, options });
      url = result.url;
      options = result.options;
    }

    // Create timeout abort controller
    const controller = new AbortController();
    const timeout = config?.timeout ?? defaultTimeout;
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    if (!options.signal) {
      options.signal = controller.signal;
    }

    try {
      let response = await fetch(url, options);
      clearTimeout(timeoutId);

      // Apply response interceptors
      for (const interceptor of responseInterceptors) {
        response = await interceptor(response);
      }

      if (!response.ok) {
        let errorData: ApiError;
        try {
          errorData = await response.json();
        } catch {
          errorData = {
            code: 'UNKNOWN_ERROR',
            message: response.statusText || 'An unknown error occurred',
          };
        }

        const error = ApiClientError.fromApiError(errorData, response.status);

        // Apply error interceptors
        for (const interceptor of errorInterceptors) {
          await interceptor(error);
        }

        throw error;
      }

      // Handle empty responses
      const contentType = response.headers.get('content-type');
      let responseData: T;

      if (contentType?.includes('application/json')) {
        responseData = await response.json();
      } else {
        responseData = (await response.text()) as T;
      }

      return {
        data: responseData,
        status: response.status,
        headers: response.headers,
      };
    } catch (error) {
      clearTimeout(timeoutId);

      if (error instanceof ApiClientError) {
        throw error;
      }

      if (error instanceof Error && error.name === 'AbortError') {
        throw new ApiClientError('Request timeout', 408, 'TIMEOUT');
      }

      throw new ApiClientError(
        error instanceof Error ? error.message : 'Network error',
        0,
        'NETWORK_ERROR'
      );
    }
  };

  return {
    /** GET request */
    get: <T>(endpoint: string, config?: RequestConfig) =>
      executeRequest<T>('GET', endpoint, undefined, config),

    /** POST request */
    post: <T>(endpoint: string, data?: unknown, config?: RequestConfig) =>
      executeRequest<T>('POST', endpoint, data, config),

    /** PUT request */
    put: <T>(endpoint: string, data?: unknown, config?: RequestConfig) =>
      executeRequest<T>('PUT', endpoint, data, config),

    /** PATCH request */
    patch: <T>(endpoint: string, data?: unknown, config?: RequestConfig) =>
      executeRequest<T>('PATCH', endpoint, data, config),

    /** DELETE request */
    delete: <T>(endpoint: string, config?: RequestConfig) =>
      executeRequest<T>('DELETE', endpoint, undefined, config),

    /** Add request interceptor */
    addRequestInterceptor: (interceptor: RequestInterceptor) => {
      requestInterceptors.push(interceptor);
      return () => {
        const index = requestInterceptors.indexOf(interceptor);
        if (index > -1) requestInterceptors.splice(index, 1);
      };
    },

    /** Add response interceptor */
    addResponseInterceptor: (interceptor: ResponseInterceptor) => {
      responseInterceptors.push(interceptor);
      return () => {
        const index = responseInterceptors.indexOf(interceptor);
        if (index > -1) responseInterceptors.splice(index, 1);
      };
    },

    /** Add error interceptor */
    addErrorInterceptor: (interceptor: ErrorInterceptor) => {
      errorInterceptors.push(interceptor);
      return () => {
        const index = errorInterceptors.indexOf(interceptor);
        if (index > -1) errorInterceptors.splice(index, 1);
      };
    },
  };
}

/** Singleton API client instance */
export const apiClient = createApiClient();

// Add auth token interceptor
apiClient.addRequestInterceptor(({ url, options }) => {
  const token = localStorage.getItem('marketplace_user');
  if (token) {
    try {
      const userData = JSON.parse(token);
      if (userData.state?.token) {
        options.headers = {
          ...options.headers,
          Authorization: `Bearer ${userData.state.token}`,
        };
      }
    } catch {
      // Ignore parse errors
    }
  }
  return { url, options };
});
