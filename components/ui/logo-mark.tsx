import Link from 'next/link';
import { cn } from '@/lib/utils';

export function LogoMark({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn('inline-flex items-center gap-3', className)}>
      <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-blush-200 via-white to-champagne text-lg font-semibold text-[#6d4e4b] shadow-soft">
        db
      </span>
      <span className="flex flex-col">
        <span className="font-serif text-2xl leading-none text-ink">diselobonito</span>
        <span className="text-xs uppercase tracking-[0.22em] text-[#8c706d]">experiencias QR</span>
      </span>
    </Link>
  );
}
