import * as React from 'react';
import { cn } from '@/lib/utils';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, ...props }, ref) => (
    <label className="flex flex-col gap-2 text-sm text-ink">
      {label ? <span className="font-medium">{label}</span> : null}
      <textarea
        ref={ref}
        className={cn(
          'min-h-28 rounded-2xl border border-blush-200 bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-blush-400 focus:ring-2 focus:ring-blush-100',
          error && 'border-blush-500 focus:ring-blush-200',
          className,
        )}
        {...props}
      />
      {error ? <span className="text-xs text-blush-700">{error}</span> : null}
    </label>
  ),
);

Textarea.displayName = 'Textarea';
