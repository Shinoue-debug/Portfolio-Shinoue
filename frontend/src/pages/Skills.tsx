import { useApi } from '@/hooks/useApi';
import { usePageTitle } from '@/hooks/usePageTitle';
import type { SkillCategory } from '@/lib/types';
import { Container, SectionHeading } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Skeleton } from '@/components/ui/Skeleton';
import { EmptyState, ErrorState } from '@/components/ui/StateView';
import { Reveal } from '@/components/ui/Reveal';

export default function Skills() {
  usePageTitle('Compétences');
  const { data, loading, error, reload } = useApi<SkillCategory[]>('/skills');
  const cats = (data ?? []).filter((c) => c.skills.length > 0);

  return (
    <Container className="py-16 md:py-24">
      <SectionHeading title="Compétences" intro="Technologies et outils que j'utilise, par domaine." />
      {loading && <div className="grid gap-6 md:grid-cols-2">{[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-40" />)}</div>}
      {error && <ErrorState error={error} onRetry={reload} />}
      {!loading && !error && cats.length === 0 && (
        <EmptyState title="Aucune compétence renseignée" hint="Ajoute des catégories et des compétences depuis le dashboard." />
      )}
      <div className="grid gap-6 md:grid-cols-2">
        {cats.map((c) => (
          <Reveal key={c.id}>
            <Card className="h-full">
              <h3 className="mb-4 text-2xl">{c.name}</h3>
              <ul className="flex flex-wrap gap-2">
                {c.skills.map((s) => <li key={s.id}><Badge tone="rose">{s.name}</Badge></li>)}
              </ul>
            </Card>
          </Reveal>
        ))}
      </div>
    </Container>
  );
}
