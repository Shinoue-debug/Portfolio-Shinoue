import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const dark = theme === 'dark';
  return (
    <button
      onClick={toggle}
      aria-label={dark ? 'Passer en mode clair' : 'Passer en mode sombre'}
      className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink transition-colors hover:border-rose hover:text-rose"
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
