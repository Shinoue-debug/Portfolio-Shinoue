import { useApi } from '@/hooks/useApi';
import { usePageTitle } from '@/hooks/usePageTitle';
import { Card } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';
import { ErrorState } from '@/components/ui/StateView';

interface Stats {
  projects: number; posts: number; skills: number; messages: number; unread_messages: number;
  messages_by_month: { month: string; count: number }[];
  recent: { type: string; title: string; at: string }[];
}
const typeLabel: Record<string, string> = { project: 'Projet', post: 'Article', message: 'Message' };

export default function Dashboard() {
  usePageTitle('Vue d\'ensemble');
  const { data, loading, error, reload } = useApi<Stats>('/admin/stats');
  if (loading) return <Skeleton className="h-64" />;
  if (error) return <ErrorState error={error} onRetry={reload} />;
  if (!data) return null;

  const cards = [
    { label: 'Projets', value: data.projects },
    { label: 'Articles', value: data.posts },
    { label: 'Compétences', value: data.skills },
    { label: 'Messages', value: data.messages, sub: `${data.unread_messages} non lu(s)` },
  ];
  const max = Math.max(1, ...data.messages_by_month.map((m) => m.count));

  return (
    <div className="space-y-8">
      <h1 className="text-4xl">Vue d'ensemble</h1>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c) => (
          <Card key={c.label}><p className="text-sm text-muted">{c.label}</p><p className="font-display text-5xl">{c.value}</p>{c.sub && <p className="text-xs text-muted">{c.sub}</p>}</Card>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="mb-4 text-2xl">Messages reçus (6 derniers mois)</h2>
          <svg viewBox="0 0 300 140" role="img" aria-label="Messages reçus par mois" className="w-full">
            {data.messages_by_month.map((m, i) => {
              const h = (m.count / max) * 90;
              return (
                <g key={m.month}>
                  <rect x={i * 50 + 10} y={105 - h} width="30" height={h} rx="8" className="fill-rose" />
                  <text x={i * 50 + 25} y={100 - h} textAnchor="middle" className="fill-ink text-[10px]">{m.count}</text>
                  <text x={i * 50 + 25} y="125" textAnchor="middle" className="fill-muted text-[9px]">{m.month.slice(5)}/{m.month.slice(2, 4)}</text>
                </g>
              );
            })}
          </svg>
        </Card>
        <Card>
          <h2 className="mb-4 text-2xl">Activité récente</h2>
          {data.recent.length === 0 ? <p className="text-sm text-muted">Aucune activité pour le moment.</p> : (
            <ul className="space-y-3">
              {data.recent.map((r, i) => (
                <li key={i} className="flex items-baseline justify-between gap-4 text-sm">
                  <span><span className="mr-2 rounded-full bg-powder/50 px-2 py-0.5 text-xs">{typeLabel[r.type] ?? r.type}</span>{r.title}</span>
                  <time className="shrink-0 text-xs text-muted">{new Date(r.at).toLocaleDateString('fr-FR')}</time>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
