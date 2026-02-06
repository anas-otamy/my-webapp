/**
 * Text component with semantic variants.
 * Provides consistent typography across the app.
 *
 * @example
 * <Text variant="h1">Page Title</Text>
 * <Text variant="body" color="secondary">Description text</Text>
 */
import { forwardRef, type HTMLAttributes, type ElementType } from 'react';
import clsx from 'clsx';
import styles from './Text.module.css';

export type TextVariant =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'body'
  | 'bodySmall'
  | 'caption'
  | 'label';

export type TextColor = 'primary' | 'secondary' | 'tertiary' | 'inverse' | 'error' | 'success';

export type TextAlign = 'left' | 'center' | 'right';

export interface TextProps extends HTMLAttributes<HTMLElement> {
  /** Typography variant */
  variant?: TextVariant;
  /** Text color */
  color?: TextColor;
  /** Text alignment */
  align?: TextAlign;
  /** Render as different element */
  as?: ElementType;
  /** Truncate with ellipsis */
  truncate?: boolean;
  /** Max number of lines before truncating */
  maxLines?: number;
  /** Bold text */
  bold?: boolean;
}

const variantElementMap: Record<TextVariant, ElementType> = {
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  body: 'p',
  bodySmall: 'p',
  caption: 'span',
  label: 'span',
};

export const Text = forwardRef<HTMLElement, TextProps>(
  (
    {
      variant = 'body',
      color = 'primary',
      align,
      as,
      truncate = false,
      maxLines,
      bold = false,
      className,
      style,
      children,
      ...props
    },
    ref
  ) => {
    const Component = as || variantElementMap[variant];

    return (
      <Component
        ref={ref}
        className={clsx(
          styles.text,
          styles[variant],
          styles[`color-${color}`],
          align && styles[`align-${align}`],
          truncate && styles.truncate,
          maxLines && styles.lineClamp,
          bold && styles.bold,
          className
        )}
        style={{
          ...style,
          ...(maxLines ? { WebkitLineClamp: maxLines } : {}),
        }}
        {...props}
      >
        {children}
      </Component>
    );
  }
);

Text.displayName = 'Text';
