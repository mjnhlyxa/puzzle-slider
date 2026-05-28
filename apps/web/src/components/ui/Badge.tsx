import React from 'react';

interface BadgeProps {
  variant: 'gold' | 'silver' | 'bronze' | 'success' | 'warning' | 'error';
  children: React.ReactNode;
}

export function Badge({ variant, children }: BadgeProps) {
  const variantClasses: Record<BadgeProps['variant'], string> = {
    gold: 'bg-amber-400 text-gray-900',
    silver: 'bg-gray-400 text-gray-900',
    bronze: 'bg-amber-700 text-white',
    success: 'bg-success/15 text-success',
    warning: 'bg-warning/15 text-warning',
    error: 'bg-error/15 text-error',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-semibold ${variantClasses[variant]}`}
    >
      {children}
    </span>
  );
}
