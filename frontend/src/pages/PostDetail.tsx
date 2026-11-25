import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Link2, Share2 } from 'lucide-react';
import { useApi } from '@/hooks/useApi';
import { usePageTitle } from '@/hooks/usePageTitle';
import type { Post } from '@/lib/types';
import { Container } from '@/components/ui/Container';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { ErrorState } from '@/components/ui/StateView';
import { Markdown } from '@/lib/markdown';
import { fmtDate } from './Blog';
import NotFound from './NotFound';

export default function PostDetail() {
  const { slug = '' } = useParams();
  const { data: post, loading, error, reload } = useApi<Post>(`/posts/${encodeURIComponent(slug)}`);
  const all = useApi<Post[]>('/posts');
  const [copied, setCopied] = useState(false);
  usePageTitle(post?.title, post?.excerpt ?? undefined);

  if (error?.status === 404) return <NotFound />;
  const recent = (all.data ?? []).filter((p) => p.slug !== slug).slice(0, 3);

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try { await navigator.share({ title: post?.title, url }); return; } catch { /* annulé */ }
    }
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* indisponible */ }
  };

  return (
    <Container className="py-16 md:py-24">
      <Link to="/blog" className="mb-8 inline-flex items-center gap-2 text-sm text-muted hover:text-rose"><ArrowLeft size={16} /> Tous les articles</Link>
      {loading && <Skeleton className="h-80" />}
      {error && error.status !== 404 && <ErrorState error={error} onRetry={reload} />}
      {post && (
        <div className="grid gap-12 lg:grid-cols-[1fr_16rem]">
          <article className="max-w-2xl">
            <div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-muted">
              {post.category && <Badge>{post.category}</Badge>}
              <time dateTime={post.published_at ?? undefined}>{fmtDate(post.published_at)}</time>
            </div>
            <h1 className="text-5xl">{post.title}</h1>
            {post.cover_url && <img src={post.cover_url} alt="" className="my-8 w-full rounded-3xl border border-line" />}
            <div className="mt-8"><Markdown text={post.content ?? ''} /></div>
            {post.tags.length > 0 && <ul className="mt-10 flex flex-wrap gap-2">{post.tags.map((t) => <li key={t}><Badge tone="rose">{t}</Badge></li>)}</ul>}
            <Button variant="ghost" className="mt-8" onClick={share}>
              {copied ? <><Check size={16} /> Lien copié</> : <>{typeof navigator.share === 'function' ? <Share2 size={16} /> : <Link2 size={16} />} Partager l'article</>}
            </Button>
          </article>
          {recent.length > 0 && (
            <aside aria-label="Articles récents">
              <h2 className="mb-4 text-2xl">Articles récents</h2>
              <ul className="space-y-4">
                {recent.map((r) => (
                  <li key={r.id}><Link to={`/blog/${r.slug}`} className="block hover:text-rose"><p className="font-display text-xl leading-tight">{r.title}</p><p className="text-xs text-muted">{fmtDate(r.published_at)}</p></Link></li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      )}
    </Container>
  );
}
