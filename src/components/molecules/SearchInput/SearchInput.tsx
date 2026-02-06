/**
 * Search input component with icon and clear button.
 *
 * @example
 * <SearchInput value={query} onChange={setQuery} placeholder="Search products..." />
 */
import { forwardRef, type InputHTMLAttributes } from 'react';
import clsx from 'clsx';
import { Icon } from '@/components/atoms/Icon';
import styles from './SearchInput.module.css';

export interface SearchInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'type'> {
  /** Input value */
  value: string;
  /** Change handler */
  onChange: (value: string) => void;
  /** Show clear button */
  showClear?: boolean;
  /** Loading state */
  loading?: boolean;
}

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  (
    {
      value,
      onChange,
      showClear = true,
      loading = false,
      placeholder = 'Search...',
      className,
      ...props
    },
    ref
  ) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange(e.target.value);
    };

    const handleClear = () => {
      onChange('');
    };

    return (
      <div className={clsx(styles.container, className)}>
        <Icon name="search" size="sm" className={styles.searchIcon} />

        <input
          ref={ref}
          type="search"
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          className={styles.input}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
          {...props}
        />

        {showClear && value && !loading && (
          <button
            type="button"
            className={styles.clearButton}
            onClick={handleClear}
            aria-label="Clear search"
          >
            <Icon name="x" size="sm" />
          </button>
        )}

        {loading && (
          <div className={styles.loader}>
            <Icon name="search" size="sm" className={styles.loadingIcon} />
          </div>
        )}
      </div>
    );
  }
);

SearchInput.displayName = 'SearchInput';
