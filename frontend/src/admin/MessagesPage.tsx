import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { api, ApiError } from '@/lib/api';
import { useApi } from '@/hooks/useApi';
import { usePageTitle } from '@/hooks/usePageTitle';
import { Badge } from '@/components/ui/Badge';
import { EmptyState, ErrorState } from '@/components/ui/StateView';
import { Skeleton } from '@/components/ui/Skeleton';
import { useToast } from './Toast';
import type { Row } from './ResourcePage';

export default function MessagesPage() {
  usePageTitle('Messages');
  const toast = useToast();
  const { data, loading, error, reload } = useApi<Row[]>('/admin/messages');
  const [open, setOpen] = useState<number | null>(null);

  const setRead = async (m: Row, read: boolean) => {
    try { await api.put(`/admin/messages/${m.id}`, { read }); reload(); }
    catch (e) { toast(e instanceof ApiError ? e.message : 'Échec', 'error'); }
  };
  const remove = async (m: Row) => {
    if (!window.confirm('Supprimer ce message ?')) return;
    try { await api.delete(`/admin/messages/${m.id}`); toast('Message supprimé'); reload(); }
    catch (e) { toast(e instanceof ApiError ? e.message : 'Échec', 'error'); }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-4xl">Messages</h1>
      {loading && <Skeleton className="h-48" />}
      {error && <ErrorState error={error} onRetry={reload} />}
      {!loading && !error && (data ?? []).length === 0 && <EmptyState title="Aucun message" hint="Les messages envoyés via le formulaire de contact apparaîtront ici." />}
      <ul className="space-y-3">
        {(data ?? []).map((m) => (
          <li key={m.id} className={`rounded-3xl border bg-surface p-5 ${m.read_at ? 'border-line' : 'border-rose'}`}>
            <div className="flex items-start justify-between gap-4">
              <button className="min-w-0 flex-1 text-left" onClick={() => { setOpen(open === m.id ? null : m.id); if (!m.read_at) void setRead(m, true); }}>
                <p className="flex flex-wrap items-center gap-2 font-medium">{m.name} {!m.read_at && <Badge tone="rose">Nouveau</Badge>}</p>
                <p className="truncate text-sm text-muted">{m.subject || m.body}</p>
              </button>
              <div className="flex shrink-0 items-center gap-1">
                <time className="mr-2 text-xs text-muted">{new Date(m.created_at).toLocaleDateString('fr-FR')}</time>
                <button className="rounded-full border border-line px-3 py-1 text-xs hover:border-rose" onClick={() => void setRead(m, !m.read_at)}>{m.read_at ? 'Marquer non lu' : 'Marquer lu'}</button>
                <button aria-label="Supprimer" className="p-2 hover:text-red-600" onClick={() => void remove(m)}><Trash2 size={16} /></button>
              </div>
            </div>
            {open === m.id && (
              <div className="mt-4 border-t border-line pt-4 text-sm">
                <p className="mb-3"><a className="text-rose underline" href={`mailto:${m.email}`}>{m.email}</a></p>
                <p className="whitespace-pre-wrap">{m.body}</p>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
