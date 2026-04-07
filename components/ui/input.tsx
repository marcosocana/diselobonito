import type { InputHTMLAttributes } from 'react';
import clsx from 'clsx';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Input({ label, className, ...props }: InputProps) {
  return (
    <label className="flex flex-col gap-2 text-sm text-[#3c2c28]">
      {label}
      <input
        className={clsx(
          'rounded-2xl border border-rose-200 bg-white/90 px-4 py-3 text-sm text-[#3e2f2a] shadow-sm outline-none transition focus:border-rose-300 focus:ring-2 focus:ring-rose-100',
          className,
        )}
        {...props}
      />
    </label>
  );
}
