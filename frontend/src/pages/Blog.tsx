import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useApi } from '@/hooks/useApi';
import { usePageTitle } from '@/hooks/usePageTitle';
import type { Post } from '@/lib/types';
import { Container, SectionHeading } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Form';
import { Skeleton } from '@/components/ui/Skeleton';
import { EmptyState, ErrorState } from '@/components/ui/StateView';

export const fmtDate = (iso: string | null) =>
  iso ? new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : '';

export default function Blog() {
  usePageTitle('Blog');
  const { data, loading, error, reload } = useApi<Post[]>('/posts');
  const [q, setQ] = useState('');
  const [cat, setCat] = useState<string | null>(null);

  const cats = useMemo(() => Array.from(new Set((data ?? []).map((p) => p.category).filter(Boolean) as string[])).sort(), [data]);
  const shown = (data ?? []).filter((p) => {
    const hay = `${p.title} ${p.excerpt ?? ''} ${p.tags.join(' ')}`.toLowerCase();
    return (!cat || p.category === cat) && hay.includes(q.trim().toLowerCase());
  });

  return (
    <Container className="py-16 md:py-24">
      <SectionHeading title="Blog" intro="Articles et retours d’expérience autour du développement web, des projets numériques et des bonnes pratiques en cybersécurité." />
      <div className="mb-8 space-y-4">
        <div className="relative max-w-md">
          <Search size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
          <Input aria-label="Rechercher un article" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher un article" className="pl-11" />
        </div>
        {cats.length > 0 && (
          <div role="group" aria-label="Catégories" className="flex flex-wrap gap-2">
            {[null, ...cats].map((c) => (
              <button key={c ?? 'all'} onClick={() => setCat(c)} aria-pressed={cat === c}
                className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${cat === c ? 'border-ink bg-ink text-bg' : 'border-line hover:border-rose hover:text-rose'}`}>
                {c ?? 'Tous'}
              </button>
            ))}
          </div>
        )}
      </div>

      {loading && <div className="grid gap-6 md:grid-cols-2">{[0, 1].map((i) => <Skeleton key={i} className="h-48" />)}</div>}
      {error && <ErrorState error={error} onRetry={reload} />}
      {!loading && !error && shown.length === 0 && (
        <EmptyState title={data?.length ? 'Aucun résultat' : 'Aucun article publié'} hint={data?.length ? 'Essaie un autre mot-clé ou une autre catégorie.' : 'Les articles publiés depuis le dashboard apparaîtront ici.'} />
      )}
      <div className="grid gap-6 md:grid-cols-2">
        {shown.map((p) => (
          <Link key={p.id} to={`/blog/${p.slug}`} className="group block">
            <Card className="h-full">
              {p.cover_url && <img src={p.cover_url} alt="" loading="lazy" className="-mx-2 -mt-2 mb-4 h-44 w-[calc(100%+1rem)] rounded-2xl object-cover" />}
              <div className="mb-3 flex items-center gap-3 text-xs text-muted">
                {p.category && <Badge>{p.category}</Badge>}
                <time dateTime={p.published_at ?? undefined}>{fmtDate(p.published_at)}</time>
              </div>
              <h3 className="text-2xl transition-colors group-hover:text-rose">{p.title}</h3>
              {p.excerpt && <p className="mt-2 text-sm text-muted">{p.excerpt}</p>}
            </Card>
          </Link>
        ))}
      </div>
    </Container>
  );
}
