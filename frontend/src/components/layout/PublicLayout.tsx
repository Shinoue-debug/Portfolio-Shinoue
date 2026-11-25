import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Header } from './Header';
import { Footer } from './Footer';
import { AssistantWidget } from '@/features/assistant/AssistantWidget';

export function PublicLayout() {
  const { pathname } = useLocation();
  const reduce = useReducedMotion();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bg">
        Aller au contenu
      </a>
      <Header />
      <motion.main id="main" key={pathname} className="flex-1" initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <Outlet />
      </motion.main>
      <Footer />
      <AssistantWidget />
    </div>
  );
}
