import { Link } from 'react-router-dom';
import { Container } from '@/components/ui/Container';
import { useProfile } from '@/context/ProfileContext';

export function Footer() {
  const { data: p } = useProfile();
  const links = [
    p?.github_url && { label: 'GitHub', href: p.github_url },
    p?.linkedin_url && { label: 'LinkedIn', href: p.linkedin_url },
    p?.email && { label: 'Email', href: `mailto:${p.email}` },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <footer className="mt-24 border-t border-line">
      <Container className="flex flex-col gap-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} SHINOUE-DEBUG</p>
        <Link to="/admin/login" className="transition-colors hover:text-rose">Espace administration</Link>
        {links.length > 0 && (
          <ul className="flex gap-6">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="transition-colors hover:text-rose">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </footer>
  );
}
