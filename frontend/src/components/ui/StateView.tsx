import type { ReactNode } from 'react';
import { RefreshCw } from 'lucide-react';
import { Button } from './Button';
import type { ApiError } from '@/lib/api';

export function ErrorState({ error, onRetry }: { error: ApiError; onRetry: () => void }) {
  return (
    <div role="alert" className="rounded-3xl border border-line bg-surface p-8 text-center">
      <p className="font-display text-2xl">Impossible de charger les données</p>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted">{error.message}</p>
      <Button variant="ghost" className="mt-6" onClick={onRetry}>
        <RefreshCw size={16} /> Réessayer
      </Button>
    </div>
  );
}

export function EmptyState({ title, hint }: { title: string; hint?: ReactNode }) {
  return (
    <div className="rounded-3xl border border-dashed border-line p-10 text-center">
      <p className="font-display text-2xl">{title}</p>
      {hint && <p className="mx-auto mt-2 max-w-md text-sm text-muted">{hint}</p>}
    </div>
  );
}
