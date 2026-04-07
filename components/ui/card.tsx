import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'glass-panel rounded-[28px] border border-white/70 bg-white/85 shadow-panel',
        className,
      )}
      {...props}
    />
  );
}
