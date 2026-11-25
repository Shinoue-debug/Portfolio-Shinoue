import type { ReactNode } from 'react';

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-3xl border border-line bg-surface p-6 shadow-soft transition-shadow duration-300 hover:shadow-lift ${className}`}>
      {children}
    </div>
  );
}
