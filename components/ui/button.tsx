import type { ButtonHTMLAttributes, ReactNode } from 'react';
import clsx from 'clsx';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
  children: ReactNode;
}

export function Button({ variant = 'primary', className, children, ...props }: ButtonProps) {
  return (
    <button
      className={clsx(
        'inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-200',
        variant === 'primary' && 'bg-rose-600 text-white shadow-soft hover:bg-rose-700',
        variant === 'secondary' && 'bg-white text-rose-800 border border-rose-200 hover:bg-rose-50',
        variant === 'ghost' && 'bg-transparent text-rose-800 hover:text-rose-600',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
