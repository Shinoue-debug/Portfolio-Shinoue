import { useRef, useState } from 'react';
import { Check, Copy, Trash2, Upload } from 'lucide-react';
import { api, ApiError } from '@/lib/api';
import { useApi } from '@/hooks/useApi';
import { usePageTitle } from '@/hooks/usePageTitle';
import { Button } from '@/components/ui/Button';
import { EmptyState, ErrorState } from '@/components/ui/StateView';
import { Skeleton } from '@/components/ui/Skeleton';
import { useToast } from './Toast';
import type { Row } from './ResourcePage';

export default function MediaPage() {
  usePageTitle('Médias');
  const toast = useToast();
  const { data, loading, error, reload } = useApi<Row[]>('/admin/media');
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState<number | null>(null);

  const upload = async (files: FileList) => {
    setBusy(true);
    for (const file of Array.from(files)) {
      const form = new FormData();
      form.append('file', file);
      try { await api.upload('/admin/media', form); toast(`${file.name} téléversé`); }
      catch (e) { toast(e instanceof ApiError ? (e.errors?.file?.[0] ?? e.message) : 'Échec', 'error'); }
    }
    setBusy(false); reload();
  };
  const copy = async (m: Row) => {
    try { await navigator.clipboard.writeText(m.url); setCopied(m.id); setTimeout(() => setCopied(null), 1500); }
    catch { toast('Copie impossible : sélectionne l\'URL manuellement', 'error'); }
  };
  const remove = async (m: Row) => {
    if (!window.confirm('Supprimer cette image ?')) return;
    try { await api.delete(`/admin/media/${m.id}`); toast('Image supprimée'); reload(); }
    catch (e) { toast(e instanceof ApiError ? e.message : 'Échec', 'error'); }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-4xl">Médias</h1>
        <Button disabled={busy} onClick={() => ref.current?.click()}><Upload size={16} /> {busy ? 'Envoi…' : 'Téléverser'}</Button>
        <input ref={ref} type="file" multiple accept="image/jpeg,image/png,image/webp,image/gif" className="hidden"
          onChange={(e) => { if (e.target.files?.length) void upload(e.target.files); e.target.value = ''; }} />
      </div>
      {loading && <Skeleton className="h-48" />}
      {error && <ErrorState error={error} onRetry={reload} />}
      {!loading && !error && (data ?? []).length === 0 && <EmptyState title="Aucune image" hint="JPG, PNG, WebP ou GIF, 4 Mo maximum." />}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {(data ?? []).map((m) => (
          <figure key={m.id} className="overflow-hidden rounded-3xl border border-line bg-surface">
            <img src={m.url} alt={m.original_name} loading="lazy" className="h-36 w-full object-cover" />
            <figcaption className="flex items-center justify-between gap-2 p-3 text-xs">
              <span className="truncate">{m.original_name}</span>
              <span className="flex shrink-0">
                <button aria-label="Copier l'URL" onClick={() => void copy(m)} className="p-2 hover:text-rose">{copied === m.id ? <Check size={15} /> : <Copy size={15} />}</button>
                <button aria-label="Supprimer" onClick={() => void remove(m)} className="p-2 hover:text-red-600"><Trash2 size={15} /></button>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
