import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Code2, ExternalLink } from 'lucide-react';
import { useApi } from '@/hooks/useApi';
import { usePageTitle } from '@/hooks/usePageTitle';
import type { Project } from '@/lib/types';
import { Container } from '@/components/ui/Container';
import { Badge, StatusBadge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { ErrorState } from '@/components/ui/StateView';
import { Markdown } from '@/lib/markdown';
import NotFound from './NotFound';

export default function ProjectDetail() {
  const { slug = '' } = useParams();
  const { data: p, loading, error, reload } = useApi<Project>(`/projects/${encodeURIComponent(slug)}`);
  usePageTitle(p?.title, p?.summary);

  if (error?.status === 404) return <NotFound />;
  return (
    <Container className="py-16 md:py-24">
      <Link to="/projects" className="mb-8 inline-flex items-center gap-2 text-sm text-muted hover:text-rose"><ArrowLeft size={16} /> Tous les projets</Link>
      {loading && <Skeleton className="h-80" />}
      {error && error.status !== 404 && <ErrorState error={error} onRetry={reload} />}
      {p && (
        <article className="max-w-3xl">
          <div className="mb-4 flex flex-wrap items-center gap-3"><Badge>{p.category}</Badge><StatusBadge status={p.status} /></div>
          <h1 className="text-5xl md:text-6xl">{p.title}</h1>
          <p className="mt-4 text-lg text-muted">{p.summary}</p>
          {p.cover_url && <img src={p.cover_url} alt={`Aperçu de ${p.title}`} className="mt-8 w-full rounded-3xl border border-line" />}

          {p.problem && <section className="mt-12"><h2 className="mb-3 text-3xl">Problématique</h2><Markdown text={p.problem} /></section>}
          {p.solution && <section className="mt-12"><h2 className="mb-3 text-3xl">Solution</h2><Markdown text={p.solution} /></section>}
          {p.features.length > 0 && (
            <section className="mt-12">
              <h2 className="mb-3 text-3xl">Fonctionnalités</h2>
              <ul className="list-disc space-y-1 pl-6 marker:text-rose">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
            </section>
          )}
          {p.technologies.length > 0 && (
            <section className="mt-12"><h2 className="mb-3 text-3xl">Stack technique</h2>
              <ul className="flex flex-wrap gap-2">{p.technologies.map((t) => <li key={t}><Badge tone="rose">{t}</Badge></li>)}</ul>
            </section>
          )}
          {p.screenshots.length > 0 && (
            <section className="mt-12"><h2 className="mb-3 text-3xl">Captures d'écran</h2>
              <div className="grid gap-4 sm:grid-cols-2">{p.screenshots.map((s) => <img key={s} src={s} alt={`Capture de ${p.title}`} loading="lazy" className="rounded-2xl border border-line" />)}</div>
            </section>
          )}
          {(p.repo_url || p.demo_url) && (
            <div className="mt-12 flex flex-wrap gap-3">
              {p.repo_url && <ButtonLink to={p.repo_url} variant="ghost"><Code2 size={16} /> Code source</ButtonLink>}
              {p.demo_url && <ButtonLink to={p.demo_url}><ExternalLink size={16} /> Voir la démo</ButtonLink>}
            </div>
          )}
        </article>
      )}
    </Container>
  );
}
