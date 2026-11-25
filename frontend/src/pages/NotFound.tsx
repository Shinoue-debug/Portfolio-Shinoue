import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <Container className="py-32 text-center">
      <h1 className="text-6xl">Page introuvable</h1>
      <p className="mt-4 text-muted">Cette adresse n'existe pas ou a été déplacée.</p>
      <ButtonLink to="/" className="mt-8">Retour à l'accueil</ButtonLink>
    </Container>
  );
}
