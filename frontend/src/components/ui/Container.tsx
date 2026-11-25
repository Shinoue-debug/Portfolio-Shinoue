import type { ReactNode } from 'react';

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function SectionHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <header className="mb-10 max-w-xl">
      <h2 className="text-4xl sm:text-5xl">{title}</h2>
      {intro && <p className="mt-3 text-muted">{intro}</p>}
    </header>
  );
}
