import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '@/lib/nav';
import { ThemeToggle } from './ThemeToggle';
import { Container } from '@/components/ui/Container';

const linkCls = ({ isActive }: { isActive: boolean }) =>
  `text-sm transition-colors hover:text-rose ${isActive ? 'text-rose' : 'text-ink'}`;

export function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-line/60 bg-bg/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        <Link to="/" className="font-display text-xl font-semibold tracking-wide sm:text-2xl">
          SHINOUE-DEBUG
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((i) => (
            <NavLink key={i.to} to={i.to} end={i.end} className={linkCls}>
              {i.label}
            </NavLink>
          ))}
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="grid h-10 w-10 place-items-center rounded-full border border-line"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Navigation mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-line/60 md:hidden"
          >
            <Container className="flex flex-col gap-4 py-5">
              {NAV_ITEMS.map((i) => (
                <NavLink key={i.to} to={i.to} end={i.end} className={linkCls}>
                  {i.label}
                </NavLink>
              ))}
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
