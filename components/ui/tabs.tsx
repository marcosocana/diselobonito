'use client';

import { cn } from '@/lib/utils';

interface TabsProps {
  value: string;
  onValueChange: (value: string) => void;
  items: Array<{ value: string; label: string }>;
}

export function Tabs({ value, onValueChange, items }: TabsProps) {
  return (
    <div className="inline-flex rounded-full border border-blush-200 bg-white p-1 shadow-sm">
      {items.map((item) => (
        <button
          key={item.value}
          type="button"
          onClick={() => onValueChange(item.value)}
          className={cn(
            'rounded-full px-4 py-2 text-sm font-semibold transition',
            value === item.value ? 'bg-blush-700 text-white' : 'text-[#6f5856] hover:bg-blush-50',
          )}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
