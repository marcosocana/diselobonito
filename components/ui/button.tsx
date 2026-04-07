import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-full text-sm font-semibold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush-300 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-blush-700 text-white shadow-soft hover:bg-blush-800',
        secondary: 'border border-blush-200 bg-white/90 text-blush-900 hover:bg-blush-50',
        ghost: 'bg-transparent text-ink hover:bg-white/60',
        luxe: 'bg-ink text-white hover:bg-[#3a2d2c]',
      },
      size: {
        default: 'px-5 py-3',
        sm: 'px-4 py-2.5 text-xs',
        lg: 'px-6 py-3.5',
        icon: 'h-10 w-10 rounded-full',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />
  ),
);

Button.displayName = 'Button';
