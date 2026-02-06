/**
 * Formatting utility functions.
 * Consistent formatting for prices, dates, and numbers.
 */
import { APP_CONFIG } from '@/constants/config';

/**
 * Format price with currency symbol.
 *
 * @example
 * formatPrice(29.99) // "$29.99"
 * formatPrice(29.99, 'EUR') // "€29.99"
 */
export function formatPrice(
  amount: number,
  currency: string = APP_CONFIG.DEFAULT_CURRENCY,
  locale: string = APP_CONFIG.DEFAULT_LOCALE
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Format price range.
 *
 * @example
 * formatPriceRange(10, 50) // "$10.00 - $50.00"
 */
export function formatPriceRange(
  min: number,
  max: number,
  currency?: string
): string {
  return `${formatPrice(min, currency)} - ${formatPrice(max, currency)}`;
}

/**
 * Format date with localization.
 *
 * @example
 * formatDate('2024-01-15') // "January 15, 2024"
 * formatDate('2024-01-15', 'short') // "1/15/24"
 */
export function formatDate(
  date: string | Date,
  style: 'full' | 'long' | 'medium' | 'short' = 'long',
  locale: string = APP_CONFIG.DEFAULT_LOCALE
): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;

  return new Intl.DateTimeFormat(locale, {
    dateStyle: style,
  }).format(dateObj);
}

/**
 * Format date and time.
 *
 * @example
 * formatDateTime('2024-01-15T10:30:00') // "January 15, 2024 at 10:30 AM"
 */
export function formatDateTime(
  date: string | Date,
  locale: string = APP_CONFIG.DEFAULT_LOCALE
): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;

  return new Intl.DateTimeFormat(locale, {
    dateStyle: 'long',
    timeStyle: 'short',
  }).format(dateObj);
}

/**
 * Format relative time (e.g., "2 hours ago").
 *
 * @example
 * formatRelativeTime(new Date(Date.now() - 3600000)) // "1 hour ago"
 */
export function formatRelativeTime(
  date: string | Date,
  locale: string = APP_CONFIG.DEFAULT_LOCALE
): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diffMs = now.getTime() - dateObj.getTime();
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });

  if (diffDays > 0) {
    return rtf.format(-diffDays, 'day');
  }
  if (diffHours > 0) {
    return rtf.format(-diffHours, 'hour');
  }
  if (diffMins > 0) {
    return rtf.format(-diffMins, 'minute');
  }
  return rtf.format(-diffSecs, 'second');
}

/**
 * Format number with compact notation.
 *
 * @example
 * formatCompactNumber(1500) // "1.5K"
 * formatCompactNumber(1500000) // "1.5M"
 */
export function formatCompactNumber(
  value: number,
  locale: string = APP_CONFIG.DEFAULT_LOCALE
): string {
  return new Intl.NumberFormat(locale, {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value);
}

/**
 * Format number with thousand separators.
 *
 * @example
 * formatNumber(1234567) // "1,234,567"
 */
export function formatNumber(
  value: number,
  locale: string = APP_CONFIG.DEFAULT_LOCALE
): string {
  return new Intl.NumberFormat(locale).format(value);
}

/**
 * Format percentage.
 *
 * @example
 * formatPercentage(0.15) // "15%"
 * formatPercentage(0.156, 1) // "15.6%"
 */
export function formatPercentage(
  value: number,
  decimals: number = 0,
  locale: string = APP_CONFIG.DEFAULT_LOCALE
): string {
  return new Intl.NumberFormat(locale, {
    style: 'percent',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

/**
 * Truncate text with ellipsis.
 *
 * @example
 * truncate('Hello world', 8) // "Hello..."
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength - 3)}...`;
}

/**
 * Format phone number (US format).
 *
 * @example
 * formatPhoneNumber('1234567890') // "(123) 456-7890"
 */
export function formatPhoneNumber(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length !== 10) return phone;

  return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
}
