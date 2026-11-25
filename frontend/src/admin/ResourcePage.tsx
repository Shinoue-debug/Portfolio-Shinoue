import { useState, type FormEvent, type ReactNode } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import { api, ApiError } from '@/lib/api';
import { useApi } from '@/hooks/useApi';
import { usePageTitle } from '@/hooks/usePageTitle';
import { Button } from '@/components/ui/Button';
import { EmptyState, ErrorState } from '@/components/ui/StateView';
import { Skeleton } from '@/components/ui/Skeleton';
import { Field, Input, LinesInput, MarkdownEditor, Select, TagsInput, Textarea } from '@/components/ui/Form';
import { ImageField } from './ImageField';
import { useToast } from './Toast';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Row = Record<string, any>;

export interface FieldDef {
  key: string;
  label: string;
  type: 'text' | 'url' | 'textarea' | 'number' | 'select' | 'tags' | 'lines' | 'bool' | 'image' | 'datetime' | 'markdown' | 'relation';
  options?: { value: string; label: string }[];
  relation?: { endpoint: string; label: string };
  hint?: string;
}

export interface ResourceConfig {
  title: string;
  singular: string;
  endpoint: string;
  columns: { key: string; label: string; render?: (row: Row) => ReactNode }[];
  fields: FieldDef[];
  defaults: Row;
  toggle?: { key: string; on: unknown; off: unknown; onLabel: string; offLabel: string };
}

const toLocal = (iso?: string | null) => {
  if (!iso) return '';
  const d = new Date(iso);
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
};

function RelationSelect({ rel, value, onChange }: { rel: { endpoint: string; label: string }; value: unknown; onChange: (v: number | null) => void }) {
  const { data } = useApi<Row[]>(`/admin/${rel.endpoint}`);
  return (
    <Select value={String(value ?? '')} onChange={(e) => onChange(e.target.value ? Number(e.target.value) : null)}>
      <option value="">— Choisir —</option>
      {(data ?? []).map((r) => <option key={r.id} value={r.id}>{r[rel.label]}</option>)}
    </Select>
  );
}

export function ResourcePage({ cfg }: { cfg: ResourceConfig }) {
  usePageTitle(cfg.title);
  const toast = useToast();
  const { data, loading, error, reload } = useApi<Row[]>(`/admin/${cfg.endpoint}`);
  const [form, setForm] = useState<Row | null>(null);
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [busy, setBusy] = useState(false);

  const openNew = () => { setErrors({}); setForm({ ...cfg.defaults }); };
  const openEdit = (row: Row) => { setErrors({}); setForm({ ...row }); };
  const set = (k: string, v: unknown) => setForm((f) => (f ? { ...f, [k]: v } : f));

  const save = async (e: FormEvent) => {
    e.preventDefault();
    if (!form) return;
    setBusy(true); setErrors({});
    const payload: Row = { ...form };
    for (const f of cfg.fields) if (f.type === 'datetime') payload[f.key] = form[f.key] ? new Date(form[f.key]).toISOString() : null;
    try {
      if (form.id) await api.put(`/admin/${cfg.endpoint}/${form.id}`, payload);
      else await api.post(`/admin/${cfg.endpoint}`, payload);
      toast(form.id ? 'Modifications enregistrées' : `${cfg.singular} créé`);
      setForm(null); reload();
    } catch (err) {
      if (err instanceof ApiError && err.errors) setErrors(err.errors);
      toast(err instanceof ApiError ? err.message : 'Échec de l\'enregistrement', 'error');
    } finally { setBusy(false); }
  };

  const remove = async (row: Row) => {
    if (!window.confirm('Supprimer définitivement cet élément ?')) return;
    try { await api.delete(`/admin/${cfg.endpoint}/${row.id}`); toast('Supprimé'); reload(); }
    catch (err) { toast(err instanceof ApiError ? err.message : 'Échec de la suppression', 'error'); }
  };

  const toggle = async (row: Row) => {
    const t = cfg.toggle!;
    const next = row[t.key] === t.on ? t.off : t.on;
    try { await api.put(`/admin/${cfg.endpoint}/${row.id}`, { ...row, [t.key]: next }); toast(next === t.on ? 'Publié' : 'Dépublié'); reload(); }
    catch (err) { toast(err instanceof ApiError ? err.message : 'Échec de la mise à jour', 'error'); }
  };

  const renderField = (f: FieldDef) => {
    const v = form?.[f.key];
    switch (f.type) {
      case 'textarea': return <Textarea value={v ?? ''} onChange={(e) => set(f.key, e.target.value)} />;
      case 'number': return <Input type="number" value={v ?? 0} onChange={(e) => set(f.key, Number(e.target.value))} />;
      case 'select': return <Select value={v ?? ''} onChange={(e) => set(f.key, e.target.value)}>{f.options?.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</Select>;
      case 'tags': return <TagsInput value={v ?? []} onChange={(x) => set(f.key, x)} />;
      case 'lines': return <LinesInput key={form?.id ?? 'new'} value={v ?? []} onChange={(x) => set(f.key, x)} />;
      case 'bool': return <input type="checkbox" checked={!!v} onChange={(e) => set(f.key, e.target.checked)} className="h-5 w-5 accent-[rgb(var(--rose))]" />;
      case 'image': return <ImageField value={v ?? ''} onChange={(x) => set(f.key, x)} />;
      case 'datetime': return <Input type="datetime-local" value={toLocal(v)} onChange={(e) => set(f.key, e.target.value)} />;
      case 'markdown': return <MarkdownEditor value={v ?? ''} onChange={(x) => set(f.key, x)} />;
      case 'relation': return <RelationSelect rel={f.relation!} value={v} onChange={(x) => set(f.key, x)} />;
      default: return <Input type={f.type === 'url' ? 'url' : 'text'} value={v ?? ''} onChange={(e) => set(f.key, e.target.value)} />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-4xl">{cfg.title}</h1>
        <Button onClick={openNew}><Plus size={16} /> Ajouter</Button>
      </div>

      {loading && <Skeleton className="h-48" />}
      {error && <ErrorState error={error} onRetry={reload} />}
      {!loading && !error && (data ?? []).length === 0 && <EmptyState title="Rien ici pour le moment" hint="Utilise « Ajouter » pour créer le premier élément." />}

      {(data ?? []).length > 0 && (
        <div className="overflow-x-auto rounded-3xl border border-line bg-surface">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-line text-muted">
              <tr>{cfg.columns.map((c) => <th key={c.key} className="px-4 py-3 font-medium">{c.label}</th>)}<th className="px-4 py-3" /></tr>
            </thead>
            <tbody>
              {(data ?? []).map((row) => (
                <tr key={row.id} className="border-b border-line/60 last:border-0">
                  {cfg.columns.map((c) => <td key={c.key} className="px-4 py-3">{c.render ? c.render(row) : String(row[c.key] ?? '')}</td>)}
                  <td className="whitespace-nowrap px-4 py-3 text-right">
                    {cfg.toggle && <button onClick={() => void toggle(row)} className="mr-2 rounded-full border border-line px-3 py-1 text-xs hover:border-rose">{row[cfg.toggle.key] === cfg.toggle.on ? cfg.toggle.offLabel : cfg.toggle.onLabel}</button>}
                    <button onClick={() => openEdit(row)} aria-label="Modifier" className="p-2 hover:text-rose"><Pencil size={16} /></button>
                    <button onClick={() => void remove(row)} aria-label="Supprimer" className="p-2 hover:text-red-600"><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {form && (
        <div className="fixed inset-0 z-50 flex justify-end bg-ink/40" onClick={() => setForm(null)}>
          <form onSubmit={save} onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={form.id ? `Modifier ${cfg.singular}` : `Nouveau ${cfg.singular}`}
            className="h-full w-full max-w-xl space-y-5 overflow-y-auto bg-bg p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl">{form.id ? 'Modifier' : 'Ajouter'}</h2>
              <button type="button" onClick={() => setForm(null)} aria-label="Fermer"><X size={20} /></button>
            </div>
            {cfg.fields.map((f) => (
              <Field key={f.key} label={f.label} hint={f.hint} error={errors[f.key]?.[0]}>{renderField(f)}</Field>
            ))}
            <div className="flex gap-3 pt-2">
              <Button type="submit" disabled={busy}>{busy ? 'Enregistrement…' : 'Enregistrer'}</Button>
              <Button type="button" variant="ghost" onClick={() => setForm(null)}>Annuler</Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
