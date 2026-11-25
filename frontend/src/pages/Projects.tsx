import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApi } from '@/hooks/useApi';
import { usePageTitle } from '@/hooks/usePageTitle';
import type { Project } from '@/lib/types';
import { Container, SectionHeading } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Badge, StatusBadge } from '@/components/ui/Badge';
import { Skeleton } from '@/components/ui/Skeleton';
import { EmptyState, ErrorState } from '@/components/ui/StateView';

function Chips({ label, items, value, onChange, allLabel }: { label: string; items: string[]; value: string | null; onChange: (v: string | null) => void; allLabel: string }) {
  if (items.length < 2) return null;
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm text-muted">{label}</span>
      {[null, ...items].map((c) => (
        <button key={c ?? 'all'} onClick={() => onChange(c)} aria-pressed={value === c}
          className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${value === c ? 'border-ink bg-ink text-bg' : 'border-line hover:border-rose hover:text-rose'}`}>
          {c ?? allLabel}
        </button>
      ))}
    </div>
  );
}

export default function Projects() {
  usePageTitle('Projets');
  const { data, loading, error, reload } = useApi<Project[]>('/projects');
  const [category, setCategory] = useState<string | null>(null);
  const [tech, setTech] = useState<string | null>(null);

  const categories = useMemo(() => Array.from(new Set((data ?? []).map((p) => p.category))).sort(), [data]);
  const techs = useMemo(() => Array.from(new Set((data ?? []).flatMap((p) => p.technologies))).sort(), [data]);
  const shown = (data ?? []).filter((p) => (!category || p.category === category) && (!tech || p.technologies.includes(tech)));

  return (
    <Container className="py-16 md:py-24">
      <SectionHeading title="Projets" intro="Réalisations terminées, en cours et expérimentales." />
      <div className="mb-8 space-y-3">
        <Chips label="Catégorie" items={categories} value={category} onChange={setCategory} allLabel="Toutes" />
        <Chips label="Technologie" items={techs} value={tech} onChange={setTech} allLabel="Toutes" />
      </div>

      {loading && <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{[0, 1, 2].map((i) => <Skeleton key={i} className="h-64" />)}</div>}
      {error && <ErrorState error={error} onRetry={reload} />}
      {!loading && !error && shown.length === 0 && (
        <EmptyState title="Aucun projet à afficher" hint="Les projets publiés depuis le dashboard apparaîtront ici." />
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <Link key={p.id} to={`/projects/${p.slug}`} className="group block">
            <Card className="flex h-full flex-col">
              {p.cover_url && <img src={p.cover_url} alt="" loading="lazy" className="-mx-2 -mt-2 mb-4 h-40 w-[calc(100%+1rem)] rounded-2xl object-cover" />}
              <div className="mb-4 flex items-center justify-between gap-3">
                <Badge>{p.category}</Badge>
                <StatusBadge status={p.status} />
              </div>
              <h3 className="text-2xl transition-colors group-hover:text-rose">{p.title}</h3>
              <p className="mt-2 flex-1 text-sm text-muted">{p.summary}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.technologies.map((t) => <li key={t}><Badge tone="rose">{t}</Badge></li>)}
              </ul>
            </Card>
          </Link>
        ))}
      </div>
    </Container>
  );
}
