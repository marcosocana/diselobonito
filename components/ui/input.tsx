import * as React from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, hint, error, ...props }, ref) => {
    return (
      <label className="flex flex-col gap-2 text-sm text-ink">
        {label ? <span className="font-medium">{label}</span> : null}
        <input
          ref={ref}
          className={cn(
            'h-12 rounded-2xl border border-blush-200 bg-white px-4 text-sm text-ink outline-none transition focus:border-blush-400 focus:ring-2 focus:ring-blush-100',
            error && 'border-blush-500 focus:ring-blush-200',
            className,
          )}
          {...props}
        />
        {error ? <span className="text-xs text-blush-700">{error}</span> : null}
        {!error && hint ? <span className="text-xs text-[#7a6764]">{hint}</span> : null}
      </label>
    );
  },
);

Input.displayName = 'Input';
