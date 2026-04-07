import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = '' }: CardProps) {
  return (
    <div className={`rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-soft backdrop-blur-xl ${className}`}>
      {children}
    </div>
  );
}
