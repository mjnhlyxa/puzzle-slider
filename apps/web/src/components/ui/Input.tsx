import React from 'react';

interface InputProps {
  placeholder?: string;
  maxLength?: number;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  className?: string;
  type?: 'text' | 'email' | 'number';
}

export function Input({
  placeholder,
  maxLength,
  value,
  onChange,
  disabled = false,
  className = '',
  type = 'text',
}: InputProps) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      maxLength={maxLength}
      value={value}
      onChange={onChange}
      disabled={disabled}
      className={`w-full h-12 px-4 bg-bg-elevated border border-border rounded-md text-[15px] text-text-primary placeholder:text-text-tertiary outline-none transition-colors focus:border-primary ${className}`}
    />
  );
}
