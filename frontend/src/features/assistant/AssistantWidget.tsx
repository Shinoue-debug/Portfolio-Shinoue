import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Mail, MessageCircle, Send, Sparkles, X } from 'lucide-react';
import { api, ApiError } from '@/lib/api';
import type { ApiEnvelope, ChatMessage } from '@/lib/types';
import { useProfile } from '@/context/ProfileContext';

const SUGGESTIONS = ['Présente-moi ton profil', 'Quels sont tes projets ?', 'Quelles compétences maîtrises-tu ?', 'Comment te contacter ?'];
const GREETING = 'Bonjour ! Je suis Shinoue AI, l\'assistant de ce portfolio. Je peux te présenter le profil, les compétences et les projets, ou t\'aider à prendre contact.';

export function AssistantWidget() {
  const { data: p } = useProfile();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }); }, [messages, loading, open]);
  useEffect(() => { if (open) inputRef.current?.focus(); }, [open]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const send = async (text: string) => {
    const content = text.trim();
    if (!content || loading) return;
    const next: ChatMessage[] = [...messages, { role: 'user', content }];
    setMessages(next); setInput(''); setLoading(true); setError(null);
    try {
      const r = await api.post<ApiEnvelope<{ reply: string }>>('/assistant', { messages: next.slice(-10) });
      setMessages([...next, { role: 'assistant', content: r.data.reply }]);
    } catch (e) {
      setError(e instanceof ApiError && e.status === 429 ? 'Trop de messages d\'affilée. Réessaie dans une minute.' : 'L\'assistant est momentanément indisponible. Tu peux me contacter directement ci-dessous.');
    } finally { setLoading(false); }
  };
  const submit = (e: FormEvent) => { e.preventDefault(); void send(input); };
  const wa = p?.whatsapp?.replace(/\D/g, '');

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.section role="dialog" aria-label="Assistant Shinoue AI"
            initial={{ opacity: 0, y: 16, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-24 right-4 z-50 flex h-[32rem] max-h-[calc(100vh-7rem)] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-3xl border border-line bg-bg shadow-lift">
            <header className="flex items-center justify-between border-b border-line px-5 py-4">
              <p className="flex items-center gap-2 font-display text-xl"><Sparkles size={16} className="text-rose" /> Shinoue AI</p>
              <button onClick={() => setOpen(false)} aria-label="Fermer l'assistant"><X size={18} /></button>
            </header>

            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm" aria-live="polite">
              <p className="max-w-[85%] rounded-2xl rounded-bl-md bg-powder/50 px-4 py-3">{GREETING}</p>
              {messages.length === 0 && (
                <div className="flex flex-wrap gap-2">
                  {SUGGESTIONS.map((s) => <button key={s} onClick={() => void send(s)} className="rounded-full border border-line px-3 py-1.5 text-xs hover:border-rose hover:text-rose">{s}</button>)}
                </div>
              )}
              {messages.map((m, i) => (
                <p key={i} className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 ${m.role === 'user' ? 'ml-auto rounded-br-md bg-ink text-bg' : 'rounded-bl-md bg-powder/50'}`}>{m.content}</p>
              ))}
              {loading && <p className="inline-flex gap-1 rounded-2xl bg-powder/50 px-4 py-3" aria-label="L'assistant écrit">{[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 animate-bounce rounded-full bg-rose" style={{ animationDelay: `${i * 0.15}s` }} />)}</p>}
              {error && <p role="alert" className="rounded-2xl border border-line px-4 py-3 text-muted">{error}</p>}
              <div ref={endRef} />
            </div>

            {(p?.email || wa) && (
              <div className="flex gap-2 border-t border-line px-4 py-2 text-xs">
                {p?.email && <a href={`mailto:${p.email}`} className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 hover:bg-powder/50"><Mail size={14} /> Email</a>}
                {wa && <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 hover:bg-powder/50"><MessageCircle size={14} /> WhatsApp</a>}
              </div>
            )}
            <form onSubmit={submit} className="flex items-center gap-2 border-t border-line p-3">
              <input ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} maxLength={500} aria-label="Ton message" placeholder="Pose ta question…"
                className="flex-1 rounded-full border border-line bg-surface px-4 py-2.5 text-sm outline-none focus:border-rose" />
              <button type="submit" disabled={loading || !input.trim()} aria-label="Envoyer" className="grid h-10 w-10 place-items-center rounded-full bg-ink text-bg disabled:opacity-40"><Send size={16} /></button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
      <button onClick={() => setOpen((o) => !o)} aria-label={open ? 'Fermer l\'assistant' : 'Ouvrir l\'assistant Shinoue AI'} aria-expanded={open}
        className="fixed bottom-5 right-4 z-50 grid h-14 w-14 place-items-center rounded-full bg-ink text-bg shadow-lift transition-colors hover:bg-rose">
        {open ? <X size={22} /> : <Sparkles size={22} />}
      </button>
    </>
  );
}
