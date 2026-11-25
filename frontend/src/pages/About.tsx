import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Container, SectionHeading } from '@/components/ui/Container';
import { ErrorState, EmptyState } from '@/components/ui/StateView';
import { Reveal } from '@/components/ui/Reveal';
import { Skeleton } from '@/components/ui/Skeleton';
import { useProfile } from '@/context/ProfileContext';
import { useApi } from '@/hooks/useApi';
import { usePageTitle } from '@/hooks/usePageTitle';
import { Markdown } from '@/lib/markdown';
import type { Experience, Project, SkillCategory } from '@/lib/types';

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <Card className="text-center">
      <p className="font-display text-4xl text-rose">{value}</p>
      <p className="mt-2 text-sm text-muted">{label}</p>
    </Card>
  );
}

function ExperienceTimeline({ items }: { items: Experience[] }) {
  if (items.length === 0) return null;

  const typeLabel: Record<Experience['type'], string> = {
    education: 'Formation',
    work: 'Expérience',
    personal: 'Projet personnel',
  };

  return (
    <ol className="space-y-5 border-l border-line pl-6">
      {items.map((item) => (
        <li key={item.id} className="relative">
          <span aria-hidden className="absolute -left-[1.9rem] top-2 h-3 w-3 rounded-full bg-rose" />
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="font-display text-2xl">{item.title}</h4>
            <Badge tone="rose">{typeLabel[item.type]}</Badge>
          </div>
          <p className="text-sm text-muted">{[item.organization, item.period].filter(Boolean).join(' · ')}</p>
          {item.description && <p className="mt-2 max-w-2xl text-sm">{item.description}</p>}
        </li>
      ))}
    </ol>
  );
}

export default function About() {
  usePageTitle('À propos');
  const profile = useProfile();
  const experiences = useApi<Experience[]>('/experiences');
  const skills = useApi<SkillCategory[]>('/skills');
  const projects = useApi<Project[]>('/projects');
  const skillCategories = (skills.data ?? []).filter((category) => category.skills.length > 0);

  return (
    <Container className="py-16 md:py-24">
      <SectionHeading title="À propos de moi" />

      {profile.loading && <Skeleton className="h-56" />}
      {profile.error && <ErrorState error={profile.error} onRetry={profile.reload} />}
      {!profile.loading && !profile.error && !profile.data?.bio && !profile.data?.goals && (
        <EmptyState title="Présentation à venir" hint="Le texte de présentation se renseigne depuis le dashboard, section Profil." />
      )}

      <section className="grid items-center gap-8 md:grid-cols-[minmax(0,1.35fr)_minmax(16rem,0.65fr)]">
        <Reveal>
          {profile.data?.bio && <Markdown text={profile.data.bio} />}
          {profile.data?.goals && (
            <div className="mt-8">
              <h3 className="mb-3 text-2xl">Objectifs professionnels</h3>
              <Markdown text={profile.data.goals} />
            </div>
          )}
        </Reveal>
        <Reveal>
          <div className="mx-auto aspect-[3/4] w-full max-w-xs overflow-hidden rounded-arch border border-line bg-surface shadow-lift">
            <img
              src={profile.data?.photo_url || '/images/profil.jpeg'}
              alt={`Portrait de ${profile.data?.name ?? 'Shinoue'}`}
              className="h-full w-full object-cover"
            />
          </div>
        </Reveal>
      </section>

      <Reveal className="mt-10 grid gap-4 sm:grid-cols-2">
        <blockquote className="rounded-3xl border border-line bg-surface p-6">
          <p className="font-display text-xl italic">« La curiosité est la clé de l'innovation. »</p>
          <cite className="mt-3 block text-sm not-italic text-muted">— Albert Einstein</cite>
        </blockquote>
        <blockquote className="rounded-3xl border border-line bg-surface p-6">
          <p className="font-display text-xl italic">« La sécurité n'est pas un produit, mais un processus. »</p>
          <cite className="mt-3 block text-sm not-italic text-muted">— Bruce Schneier</cite>
        </blockquote>
      </Reveal>

      <section className="mt-16">
        <h3 className="mb-6 text-3xl">En quelques chiffres</h3>
        <div className="grid gap-4 sm:grid-cols-3">
          {projects.loading ? (
            <Skeleton className="h-28" />
          ) : projects.error ? (
            <ErrorState error={projects.error} onRetry={projects.reload} />
          ) : (
            <Stat value={`${projects.data?.length ?? 0}+`} label="Projets réalisés" />
          )}
          <Stat value="5+" label="Langages maîtrisés" />
          <Stat value="3+" label="Années d'apprentissage" />
        </div>
      </section>

      <section className="mt-16">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <h3 className="text-3xl">Mes compétences</h3>
          <Link to="/skills" className="text-sm text-rose underline underline-offset-4">Voir toutes les compétences</Link>
        </div>
        {skills.loading && <Skeleton className="h-36" />}
        {skills.error && <ErrorState error={skills.error} onRetry={skills.reload} />}
        {!skills.loading && !skills.error && skillCategories.length === 0 && (
          <EmptyState title="Aucune compétence renseignée" hint="Ajoute des catégories et des compétences depuis le dashboard." />
        )}
        <div className="grid gap-4 md:grid-cols-3">
          {skillCategories.map((category) => (
            <Reveal key={category.id}>
              <Card className="h-full">
                <h4 className="mb-4 text-xl">{category.name}</h4>
                <ul className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => <li key={skill.id}><Badge tone="rose">{skill.name}</Badge></li>)}
                </ul>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <h3 className="text-3xl">Mes expériences</h3>
          <Link to="/experience" className="text-sm text-rose underline underline-offset-4">Voir mon parcours</Link>
        </div>
        {experiences.loading && <Skeleton className="h-56" />}
        {experiences.error && <ErrorState error={experiences.error} onRetry={experiences.reload} />}
        {!experiences.loading && !experiences.error && (experiences.data ?? []).length === 0 && (
          <EmptyState title="Parcours à renseigner" hint="Ajoute formations, expériences et projets personnels depuis le dashboard." />
        )}
        {!experiences.loading && !experiences.error && <ExperienceTimeline items={experiences.data ?? []} />}
      </section>
    </Container>
  );
}
