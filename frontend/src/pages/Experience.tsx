import { useApi } from '@/hooks/useApi';
import { usePageTitle } from '@/hooks/usePageTitle';
import type { Experience as Exp } from '@/lib/types';
import { Container, SectionHeading } from '@/components/ui/Container';
import { Skeleton } from '@/components/ui/Skeleton';
import { EmptyState, ErrorState } from '@/components/ui/StateView';

function Timeline({ title, items }: { title: string; items: Exp[] }) {
  if (items.length === 0) return null;
  return (
    <section className="mb-14">
      <h3 className="mb-6 text-3xl">{title}</h3>
      <ol className="space-y-6 border-l border-line pl-6">
        {items.map((e) => (
          <li key={e.id} className="relative">
            <span aria-hidden className="absolute -left-[1.9rem] top-2 h-3 w-3 rounded-full bg-rose" />
            <p className="font-display text-2xl">{e.title}</p>
            <p className="text-sm text-muted">{[e.organization, e.period].filter(Boolean).join(' · ')}</p>
            {e.description && <p className="mt-2 max-w-2xl text-sm">{e.description}</p>}
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function Experience() {
  usePageTitle('Parcours');
  const { data, loading, error, reload } = useApi<Exp[]>('/experiences');
  const all = data ?? [];
  return (
    <Container className="py-16 md:py-24">
      <SectionHeading title="Parcours" intro="Formation et expériences professionnelles." />
      {loading && <Skeleton className="h-56" />}
      {error && <ErrorState error={error} onRetry={reload} />}
      {!loading && !error && all.length === 0 && (
        <EmptyState title="Parcours à renseigner" hint="Ajoute formations et expériences depuis le dashboard." />
      )}
      <Timeline title="Formation" items={all.filter((e) => e.type === 'education')} />
      <Timeline title="Expériences professionnelles" items={all.filter((e) => e.type === 'work')} />
      <Timeline title="Projets personnels" items={all.filter((e) => e.type === 'personal')} />
    </Container>
  );
}
