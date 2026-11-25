import { useRef, useState, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from 'react';
import { Bold, Eye, Heading2, Italic, Link2, List, Pencil } from 'lucide-react';
import { Markdown } from '@/lib/markdown';

const control =
  'w-full rounded-2xl border border-line bg-surface px-4 py-3 text-sm outline-none transition-colors focus:border-rose placeholder:text-muted/70';

export function Field({ label, error, hint, children }: { label: string; error?: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      {children}
      {hint && !error && <span className="mt-1 block text-xs text-muted">{hint}</span>}
      {error && <span role="alert" className="mt-1 block text-xs text-red-600 dark:text-red-400">{error}</span>}
    </label>
  );
}

export const Input = (p: InputHTMLAttributes<HTMLInputElement>) => <input {...p} className={`${control} ${p.className ?? ''}`} />;
export const Textarea = (p: TextareaHTMLAttributes<HTMLTextAreaElement>) => (
  <textarea {...p} className={`${control} min-h-28 ${p.className ?? ''}`} />
);
export const Select = (p: React.SelectHTMLAttributes<HTMLSelectElement>) => <select {...p} className={`${control} ${p.className ?? ''}`} />;

export function TagsInput({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const [draft, setDraft] = useState('');
  const add = () => {
    const t = draft.trim().replace(/,$/, '');
    if (t && !value.includes(t)) onChange([...value, t]);
    setDraft('');
  };
  return (
    <div className={`${control} flex flex-wrap items-center gap-2`}>
      {value.map((t) => (
        <span key={t} className="inline-flex items-center gap-1 rounded-full bg-powder/60 px-3 py-1 text-xs">
          {t}
          <button type="button" aria-label={`Retirer ${t}`} onClick={() => onChange(value.filter((x) => x !== t))}>×</button>
        </span>
      ))}
      <input
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); add(); }
        }}
        onBlur={add}
        placeholder="Ajouter puis Entrée"
        className="min-w-32 flex-1 bg-transparent outline-none"
      />
    </div>
  );
}

export function LinesInput({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const [raw, setRaw] = useState(value.join('\n'));
  return (
    <Textarea
      value={raw}
      onChange={(e) => {
        setRaw(e.target.value);
        onChange(e.target.value.split('\n').map((l) => l.trim()).filter(Boolean));
      }}
      placeholder="Un élément par ligne"
    />
  );
}

export function MarkdownEditor({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const [preview, setPreview] = useState(false);

  const wrap = (before: string, after = before, placeholder = 'texte') => {
    const el = ref.current;
    if (!el) return;
    const { selectionStart: s, selectionEnd: e } = el;
    const sel = value.slice(s, e) || placeholder;
    onChange(value.slice(0, s) + before + sel + after + value.slice(e));
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(s + before.length, s + before.length + sel.length); });
  };
  const tools = [
    { icon: Bold, label: 'Gras', run: () => wrap('**') },
    { icon: Italic, label: 'Italique', run: () => wrap('*') },
    { icon: Heading2, label: 'Titre', run: () => wrap('\n\n## ', '\n\n', 'Titre') },
    { icon: List, label: 'Liste', run: () => wrap('\n\n- ', '\n\n', 'élément') },
    { icon: Link2, label: 'Lien', run: () => wrap('[', '](https://)', 'texte du lien') },
  ];

  return (
    <div className="rounded-2xl border border-line bg-surface">
      <div className="flex items-center gap-1 border-b border-line p-2">
        {tools.map((t) => (
          <button key={t.label} type="button" onClick={t.run} aria-label={t.label} disabled={preview}
            className="grid h-9 w-9 place-items-center rounded-full hover:bg-powder/50 disabled:opacity-40">
            <t.icon size={16} />
          </button>
        ))}
        <button type="button" onClick={() => setPreview((p) => !p)}
          className="ml-auto inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs hover:bg-powder/50">
          {preview ? <><Pencil size={14} /> Éditer</> : <><Eye size={14} /> Aperçu</>}
        </button>
      </div>
      {preview ? (
        <div className="min-h-64 p-5">{value.trim() ? <Markdown text={value} /> : <p className="text-sm text-muted">Rien à afficher.</p>}</div>
      ) : (
        <textarea ref={ref} value={value} onChange={(e) => onChange(e.target.value)}
          className="min-h-64 w-full resize-y bg-transparent p-5 text-sm outline-none" placeholder="Rédige ton article en Markdown…" />
      )}
    </div>
  );
}
