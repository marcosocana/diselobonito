import * as React from 'react';
import { cn } from '@/lib/utils';

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, children, ...props }, ref) => (
    <label className="flex flex-col gap-2 text-sm text-ink">
      {label ? <span className="font-medium">{label}</span> : null}
      <select
        ref={ref}
        className={cn(
          'h-12 rounded-2xl border border-blush-200 bg-white px-4 text-sm text-ink outline-none transition focus:border-blush-400 focus:ring-2 focus:ring-blush-100',
          error && 'border-blush-500 focus:ring-blush-200',
          className,
        )}
        {...props}
      >
        {children}
      </select>
      {error ? <span className="text-xs text-blush-700">{error}</span> : null}
    </label>
  ),
);

Select.displayName = 'Select';
