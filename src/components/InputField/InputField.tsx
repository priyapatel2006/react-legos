import React, { useState, forwardRef } from 'react';
import type { InputFieldProps } from './InputField.types';

const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  (
    {
      value,
      onChange,
      label,
      placeholder,
      helperText,
      errorMessage,
      disabled = false,
      invalid = false,
      variant = 'outlined',
      size = 'md',
      type = 'text',
      name,
      id,
      required = false,
      showClearButton = false,
      showPasswordToggle = false,
      loading = false,
      className = '',
      onClear,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const [internalValue, setInternalValue] = useState(value || '');

    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
    const isPasswordField = type === 'password';
    const inputType = isPasswordField && showPassword ? 'text' : type;
    const hasError = invalid || !!errorMessage;
    const hasValue = (value !== undefined ? value : internalValue).length > 0;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      if (onChange) {
        onChange(e);
      } else {
        setInternalValue(newValue);
      }
    };

    const handleClear = () => {
      if (onClear) {
        onClear();
      } else {
        setInternalValue('');
        if (onChange) {
          const event = {
            target: { value: '' },
            currentTarget: { value: '' },
          } as React.ChangeEvent<HTMLInputElement>;
          onChange(event);
        }
      }
    };

    const togglePasswordVisibility = () => {
      setShowPassword(!showPassword);
    };

    // Size classes
    const sizeClasses = {
      sm: 'px-2 py-1 text-sm',
      md: 'px-3 py-2 text-base',
      lg: 'px-4 py-3 text-lg',
    };

    const labelSizeClasses = {
      sm: 'text-xs',
      md: 'text-sm',
      lg: 'text-base',
    };

    // Variant classes
    const variantClasses = {
      filled: hasError
        ? 'bg-red-50 border border-red-300 focus:border-red-500 focus:ring-red-200'
        : 'bg-gray-50 border border-gray-300 focus:border-blue-500 focus:ring-blue-200',
      outlined: hasError
        ? 'bg-white border border-red-300 focus:border-red-500 focus:ring-red-200'
        : 'bg-white border border-gray-300 focus:border-blue-500 focus:ring-blue-200',
      ghost: hasError
        ? 'bg-transparent border-b border-red-300 focus:border-red-500 rounded-none'
        : 'bg-transparent border-b border-gray-300 focus:border-blue-500 rounded-none',
    };

    const baseInputClasses = `
      w-full
      transition-all
      duration-200
      focus:outline-none
      focus:ring-2
      focus:ring-opacity-50
      disabled:bg-gray-100
      disabled:text-gray-500
      disabled:cursor-not-allowed
      ${variant !== 'ghost' ? 'rounded-md' : ''}
      ${sizeClasses[size]}
      ${variantClasses[variant]}
      ${loading ? 'animate-pulse' : ''}
      ${className}
    `;

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className={`block font-medium text-gray-700 mb-1 ${labelSizeClasses[size]} ${
              required ? "after:content-['*'] after:text-red-500 after:ml-1" : ''
            }`}
          >
            {label}
          </label>
        )}
        
        <div className="relative">
          <input
            ref={ref}
            id={inputId}
            name={name}
            type={inputType}
            value={value !== undefined ? value : internalValue}
            onChange={handleChange}
            placeholder={placeholder}
            disabled={disabled || loading}
            required={required}
            className={baseInputClasses}
            aria-invalid={hasError}
            aria-describedby={
              hasError
                ? `${inputId}-error`
                : helperText
                ? `${inputId}-helper`
                : undefined
            }
            {...props}
          />

          {/* Clear button */}
          {showClearButton && hasValue && !disabled && !loading && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
              aria-label="Clear input"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          )}

          {/* Password toggle */}
          {showPasswordToggle && isPasswordField && !disabled && !loading && (
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className={`absolute top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none ${
                showClearButton && hasValue ? 'right-8' : 'right-2'
              }`}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"
                  />
                </svg>
              ) : (
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
              )}
            </button>
          )}

          {/* Loading spinner */}
          {loading && (
            <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
            </div>
          )}
        </div>

        {/* Helper text or error message */}
        {(helperText || errorMessage) && (
          <p
            id={hasError ? `${inputId}-error` : `${inputId}-helper`}
            className={`mt-1 text-xs ${
              hasError ? 'text-red-600' : 'text-gray-500'
            }`}
            role={hasError ? 'alert' : undefined}
          >
            {errorMessage || helperText}
          </p>
        )}
      </div>
    );
  }
);

InputField.displayName = 'InputField';

export default InputField;