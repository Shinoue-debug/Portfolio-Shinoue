import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MessageCircle } from 'lucide-react';
import { api, ApiError } from '@/lib/api';
import { usePageTitle } from '@/hooks/usePageTitle';
import { useProfile } from '@/context/ProfileContext';
import { Container, SectionHeading } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Field, Input, Textarea } from '@/components/ui/Form';

export default function Contact() {
  usePageTitle('Contact', 'Écris-moi pour un projet, une opportunité ou une question.');
  const { data: p } = useProfile();
  const [form, setForm] = useState({ name: '', email: '', subject: '', body: '', website: '' });
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const fe = (k: string) => error?.errors?.[k]?.[0];

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true); setError(null);
    try { await api.post('/messages', form); setSent(true); }
    catch (err) { setError(err instanceof ApiError ? err : new ApiError('Une erreur est survenue.', 0)); }
    finally { setBusy(false); }
  };

  const wa = p?.whatsapp?.replace(/\D/g, '');
  const links = [
    p?.email && { label: p.email, href: `mailto:${p.email}`, icon: Mail },
    wa && { label: 'WhatsApp', href: `https://wa.me/${wa}`, icon: MessageCircle },
    p?.github_url && { label: 'GitHub', href: p.github_url, icon: null },
    p?.linkedin_url && { label: 'LinkedIn', href: p.linkedin_url, icon: null },
  ].filter(Boolean) as { label: string; href: string; icon: typeof Mail | null }[];

  return (
    <Container className="py-16 md:py-24">
      <SectionHeading title="Contact" intro="Un projet, une opportunité, une question : écris-moi." />
      <div className="grid gap-12 md:grid-cols-[1.3fr_1fr]">
        {sent ? (
          <div role="status" className="rounded-3xl border border-line bg-surface p-10 text-center">
            <CheckCircle2 className="mx-auto text-rose" size={36} />
            <p className="mt-4 font-display text-3xl">Message envoyé</p>
            <p className="mt-2 text-sm text-muted">Merci, je te réponds dès que possible.</p>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Nom" error={fe('name')}><Input required value={form.name} onChange={set('name')} autoComplete="name" /></Field>
              <Field label="Email" error={fe('email')}><Input required type="email" value={form.email} onChange={set('email')} autoComplete="email" /></Field>
            </div>
            <Field label="Objet (facultatif)" error={fe('subject')}><Input value={form.subject} onChange={set('subject')} /></Field>
            <Field label="Message" error={fe('body')}><Textarea required rows={6} value={form.body} onChange={set('body')} /></Field>
            <input tabIndex={-1} autoComplete="off" aria-hidden className="hidden" name="website" value={form.website} onChange={set('website')} />
            {error && !error.errors && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{error.message}</p>}
            <Button type="submit" disabled={busy}>{busy ? 'Envoi…' : 'Envoyer le message'}</Button>
          </form>
        )}
        {links.length > 0 && (
          <ul className="space-y-3 self-start">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-line bg-surface px-5 py-4 transition-colors hover:border-rose hover:text-rose">
                  {l.icon && <l.icon size={18} />}{l.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Container>
  );
}
