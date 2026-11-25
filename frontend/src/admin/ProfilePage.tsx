import { useEffect, useState, type FormEvent } from 'react';
import { api, ApiError } from '@/lib/api';
import { useApi } from '@/hooks/useApi';
import { usePageTitle } from '@/hooks/usePageTitle';
import { useProfile } from '@/context/ProfileContext';
import { Button } from '@/components/ui/Button';
import { ErrorState } from '@/components/ui/StateView';
import { Skeleton } from '@/components/ui/Skeleton';
import { Field, Input, Textarea } from '@/components/ui/Form';
import { ImageField } from './ImageField';
import { useToast } from './Toast';
import type { Row } from './ResourcePage';

export default function ProfilePage() {
  usePageTitle('Profil');
  const toast = useToast();
  const publicProfile = useProfile();
  const { data, loading, error, reload } = useApi<Row>('/admin/profile');
  const [form, setForm] = useState<Row>({});
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [busy, setBusy] = useState(false);
  useEffect(() => { if (data) setForm(data); }, [data]);
  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const save = async (e: FormEvent) => {
    e.preventDefault(); setBusy(true); setErrors({});
    try { await api.put('/admin/profile', form); toast('Profil enregistré'); publicProfile.reload(); }
    catch (err) { if (err instanceof ApiError && err.errors) setErrors(err.errors); toast(err instanceof ApiError ? err.message : 'Échec', 'error'); }
    finally { setBusy(false); }
  };

  if (loading) return <Skeleton className="h-96" />;
  if (error) return <ErrorState error={error} onRetry={reload} />;

  const text = (k: string, label: string, type = 'text', hint?: string) => (
    <Field label={label} error={errors[k]?.[0]} hint={hint}><Input type={type} value={form[k] ?? ''} onChange={(e) => set(k, e.target.value)} /></Field>
  );
  const area = (k: string, label: string, hint?: string) => (
    <Field label={label} error={errors[k]?.[0]} hint={hint}><Textarea rows={6} value={form[k] ?? ''} onChange={(e) => set(k, e.target.value)} /></Field>
  );

  return (
    <form onSubmit={save} className="max-w-2xl space-y-5">
      <h1 className="text-4xl">Profil</h1>
      {text('name', 'Nom')}
      {text('title', 'Titre professionnel')}
      {text('tagline', 'Phrase d\'accroche')}
      <Field label="Portrait" error={errors.photo_url?.[0]}><ImageField value={form.photo_url ?? ''} onChange={(v) => set('photo_url', v)} /></Field>
      {area('bio', 'Présentation', 'Markdown simple accepté (gras, listes, liens).')}
      {area('goals', 'Objectifs professionnels')}
      {text('email', 'Email', 'email')}
      {text('whatsapp', 'WhatsApp', 'text', 'Numéro avec indicatif, par exemple +221…')}
      {text('github_url', 'GitHub', 'url')}
      {text('linkedin_url', 'LinkedIn', 'url')}
      <Button type="submit" disabled={busy}>{busy ? 'Enregistrement…' : 'Enregistrer'}</Button>
    </form>
  );
}
