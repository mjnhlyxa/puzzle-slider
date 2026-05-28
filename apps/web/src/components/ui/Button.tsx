import React from 'react';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

export function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  children,
  onClick,
  className = '',
  type = 'button',
}: ButtonProps) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 font-medium rounded-md transition-all duration-100 ease-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-bg-page disabled:opacity-50 disabled:cursor-not-allowed';

  const variantClasses = {
    primary:
      'bg-primary text-white hover:bg-primary-hover focus:ring-primary active:scale-[0.97]',
    secondary:
      'bg-secondary text-white hover:bg-secondary-hover focus:ring-secondary active:scale-[0.97]',
    ghost:
      'bg-transparent text-text-secondary border border-border hover:bg-bg-elevated hover:text-text-primary focus:ring-border active:scale-[0.97]',
    danger:
      'bg-transparent text-error border border-error hover:bg-error/10 focus:ring-error active:scale-[0.97]',
  };

  const sizeClasses = {
    sm: 'h-8 px-3 text-[13px]',
    md: 'h-10 px-5 text-[15px]',
    lg: 'h-12 px-8 text-[18px]',
  };

  return (
    <button
      type={type}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      disabled={disabled || loading}
      onClick={onClick}
    >
      {loading && (
        <svg
          className="animate-spin h-4 w-4"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
      )}
      {children}
    </button>
  );
}
