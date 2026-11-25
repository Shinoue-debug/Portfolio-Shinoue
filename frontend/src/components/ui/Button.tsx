import { Link } from 'react-router-dom';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'ghost';
const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none';
const variants: Record<Variant, string> = {
  primary: 'bg-ink text-bg hover:bg-rose hover:shadow-lift',
  ghost: 'border border-line text-ink hover:border-rose hover:text-rose',
};

interface Common { variant?: Variant; children: ReactNode; className?: string }

export function Button({ variant = 'primary', className = '', ...props }: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={`${base} ${variants[variant]} ${className}`} {...props} />;
}

export function ButtonLink({ variant = 'primary', to, className = '', children }: Common & { to: string }) {
  const external = /^(https?:|mailto:|tel:)/.test(to);
  const cls = `${base} ${variants[variant]} ${className}`;
  return external ? (
    <a href={to} className={cls} target={to.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
      {children}
    </a>
  ) : (
    <Link to={to} className={cls}>{children}</Link>
  );
}
