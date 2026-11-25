import { Fragment, type ReactNode } from 'react';

const INLINE = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\(https?:\/\/[^)\s]+\))/g;

function inline(text: string): ReactNode[] {
  return text
    .split(INLINE)
    .filter(Boolean)
    .map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) return <strong key={i}>{part.slice(2, -2)}</strong>;
      const link = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/);
      if (link)
        return (
          <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer" className="text-rose underline underline-offset-4">
            {link[1]}
          </a>
        );
      if (part.startsWith('*') && part.endsWith('*') && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>;
      return <Fragment key={i}>{part}</Fragment>;
    });
}

/** Rendu Markdown minimal et sûr : aucun HTML brut n'est interprété (pas de dangerouslySetInnerHTML). */
export function Markdown({ text }: { text: string }) {
  const blocks = text.replace(/\r\n/g, '\n').split(/\n{2,}/).filter((b) => b.trim());
  return (
    <div className="space-y-5 leading-relaxed">
      {blocks.map((block, i) => {
        const lines = block.split('\n');
        const h = block.match(/^(#{1,3}) (.+)$/);
        if (h && lines.length === 1) {
          const cls = h[1].length === 1 ? 'text-4xl' : h[1].length === 2 ? 'text-3xl' : 'text-2xl';
          return <h3 key={i} className={`${cls} pt-4`}>{inline(h[2])}</h3>;
        }
        if (lines.every((l) => /^- /.test(l))) {
          return (
            <ul key={i} className="list-disc space-y-1 pl-6 marker:text-rose">
              {lines.map((l, j) => <li key={j}>{inline(l.slice(2))}</li>)}
            </ul>
          );
        }
        return (
          <p key={i}>
            {lines.map((l, j) => (
              <Fragment key={j}>{j > 0 && <br />}{inline(l)}</Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
}
