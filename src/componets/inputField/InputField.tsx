
import { useId, useState } from 'react';
import clsx from 'clsx';
import type { InputFieldProps } from './InputField.props';
import { sizeClasses, variantClasses } from './InputField.styles';

export const InputField: React.FC<InputFieldProps> = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  loading = false,
  variant = 'outlined',
  size = 'md',
  type = 'text',
  showClearButton = false,
  showPasswordToggle = false,
  className,
  id,
}) => {
  const autoId = useId();
  const inputId = id ?? `input-${autoId}`;
  const [internalType, setInternalType] = useState(type);

  const handleClear = () => {
    const e = { target: { value: '' } } as unknown as React.ChangeEvent<HTMLInputElement>;
    onChange?.(e);
  };

  const togglePassword = () => {
    setInternalType((prev) => (prev === 'password' ? 'text' : 'password'));
  };

  return (
    <div className={clsx('w-full', className)}>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-200"
        >
          {label}
        </label>
      )}

      <div
        className={clsx(
          'relative rounded-md flex items-center',
          variantClasses[variant],
          sizeClasses[size],
          invalid && 'ring-2 ring-red-500',
          disabled && 'opacity-50 cursor-not-allowed'
        )}
      >
        <input
          id={inputId}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          type={internalType}
          disabled={disabled || loading}
          aria-invalid={invalid || undefined}
          aria-describedby={
            errorMessage
              ? `${inputId}-error`
              : helperText
              ? `${inputId}-help`
              : undefined
          }
          className="w-full bg-transparent outline-none placeholder-gray-400 dark:placeholder-gray-500 disabled:cursor-not-allowed"
        />

        {/* Loading spinner */}
        {loading && (
          <div role="status" aria-label="loading" className="pr-2">
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            </svg>
          </div>
        )}

        {/* Clear button */}
        {showClearButton && !disabled && !loading && value && (
          <button
            type="button"
            aria-label="Clear input"
            onClick={handleClear}
            className="pr-2 text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        )}

        {/* Password toggle */}
        {showPasswordToggle && type === 'password' && !disabled && (
          <button
            type="button"
            aria-label={internalType === 'password' ? 'Show password' : 'Hide password'}
            onClick={togglePassword}
            className="pr-2 text-gray-500 hover:text-gray-700"
          >
            {internalType === 'password' ? '👁️' : '🙈'}
          </button>
        )}
      </div>

      {/* Helper / error */}
      {errorMessage ? (
        <p id={`${inputId}-error`} role="alert" className="mt-1 text-sm text-red-600">
          {errorMessage}
        </p>
      ) : helperText ? (
        <p id={`${inputId}-help`} className="mt-1 text-sm text-gray-500">
          {helperText}
        </p>
      ) : null}
    </div>
  );
};
