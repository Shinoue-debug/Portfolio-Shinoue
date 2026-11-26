import { motion, useReducedMotion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/Button';
import { useProfile } from '@/context/ProfileContext';
import { Skeleton } from '@/components/ui/Skeleton';
import { usePageTitle } from '@/hooks/usePageTitle';

const DEFAULT_TITLE = 'Full-Stack Developer | Software Engineering Student';

export default function Home() {
  const { data: p, loading } = useProfile();
  const reduce = useReducedMotion();
  usePageTitle(undefined, p?.tagline ?? DEFAULT_TITLE);

  const rise = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay: 0.12 * i, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-glow/30 blur-3xl" />
      <Container className="relative grid items-center gap-12 py-16 md:grid-cols-[1.4fr_1fr] md:py-28">
        <div>
          <motion.h1 {...rise(0)} className="text-[22vw] font-medium leading-[0.85] md:text-[9rem]">
            {p?.name ?? 'Shinoue'}
          </motion.h1>
          <motion.div {...rise(1)} className="mt-6 max-w-md text-lg text-muted">
            {loading ? <Skeleton className="h-6 w-72" /> : p?.title ?? DEFAULT_TITLE}
          </motion.div>
          {p?.tagline && (
            <motion.p {...rise(2)} className="mt-4 max-w-md font-display text-2xl italic text-rose">
              {p.tagline}
            </motion.p>
          )}
          <motion.div {...rise(3)} className="mt-10 flex flex-wrap gap-3">
            <ButtonLink to="/projects">Voir mes projets</ButtonLink>
            <ButtonLink to="/contact" variant="ghost">Me contacter</ButtonLink>
          </motion.div>
          <motion.blockquote {...rise(4)} className="mt-10 max-w-xl border-l-2 border-rose pl-5">
            <p className="font-display text-xl italic text-muted">
              « Aie de la détermination, ainsi tu dépasseras ta génération. »
            </p>
            <cite className="mt-3 block text-sm not-italic text-muted">
              — Cheikh Ahmadou Bamba, <span className="italic">Kun Kaatiman</span>
            </cite>
          </motion.blockquote>
        </div>

        <motion.div {...rise(2)} className="mx-auto w-full max-w-xs md:max-w-none">
          <div className="aspect-[3/4] overflow-hidden rounded-arch border border-line bg-gradient-to-b from-powder/70 to-surface shadow-lift">
            {p?.photo_url && (
              <img src={p.photo_url} alt={`Portrait de ${p.name}`} className="h-full w-full object-cover" />
            )}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
