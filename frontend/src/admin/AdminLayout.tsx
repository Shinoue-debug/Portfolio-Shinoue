import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { BookOpen, Briefcase, FolderKanban, Image, LayoutDashboard, LogOut, Mail, Menu, Sparkles, Tags, User, X, GraduationCap } from 'lucide-react';
import { useAuth } from './AuthContext';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { ToastProvider } from './Toast';

const items = [
  { to: '/admin', label: 'Vue d\'ensemble', icon: LayoutDashboard, end: true },
  { to: '/admin/projects', label: 'Projets', icon: FolderKanban },
  { to: '/admin/skill-categories', label: 'Catégories de compétences', icon: Tags },
  { to: '/admin/skills', label: 'Compétences', icon: Sparkles },
  { to: '/admin/experiences', label: 'Parcours', icon: GraduationCap },
  { to: '/admin/posts', label: 'Blog', icon: BookOpen },
  { to: '/admin/messages', label: 'Messages', icon: Mail },
  { to: '/admin/media', label: 'Médias', icon: Image },
  { to: '/admin/profile', label: 'Profil', icon: User },
] as const;

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  const nav = (
    <nav aria-label="Administration" className="flex flex-col gap-1">
      {items.map((i) => (
        <NavLink key={i.to} to={i.to} end={'end' in i && i.end} onClick={() => setOpen(false)}
          className={({ isActive }) => `flex items-center gap-3 rounded-2xl px-4 py-2.5 text-sm transition-colors ${isActive ? 'bg-ink text-bg' : 'hover:bg-powder/50'}`}>
          <i.icon size={16} /> {i.label}
        </NavLink>
      ))}
    </nav>
  );

  return (
    <ToastProvider>
      <div className="min-h-screen md:grid md:grid-cols-[17rem_1fr]">
        <aside className={`${open ? 'block' : 'hidden'} border-r border-line bg-surface p-5 md:sticky md:top-0 md:block md:h-screen md:overflow-y-auto`}>
          <Link to="/admin" className="mb-6 hidden font-display text-2xl font-semibold md:block">SHINOUE-DEBUG</Link>
          {nav}
          <div className="mt-6 space-y-2 border-t border-line pt-4 text-sm">
            <Link to="/" target="_blank" className="block px-4 py-2 text-muted hover:text-rose">Voir le site</Link>
            <button onClick={() => void logout()} className="flex w-full items-center gap-3 px-4 py-2 text-muted hover:text-rose"><LogOut size={16} /> Se déconnecter</button>
          </div>
        </aside>
        <div className="min-w-0">
          <header className="flex h-16 items-center justify-between border-b border-line px-5">
            <button className="grid h-10 w-10 place-items-center rounded-full border border-line md:hidden" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
            <p className="hidden text-sm text-muted md:block"><Briefcase size={14} className="mr-2 inline" />{user?.email}</p>
            <ThemeToggle />
          </header>
          <main className="p-5 md:p-10"><Outlet /></main>
        </div>
      </div>
    </ToastProvider>
  );
}
