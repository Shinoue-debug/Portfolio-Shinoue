import { Badge, statusLabel } from '@/components/ui/Badge';
import type { ProjectStatus } from '@/lib/types';
import type { ResourceConfig } from './ResourcePage';

const pub = (v: boolean) => <Badge tone={v ? 'ink' : 'neutral'}>{v ? 'Publié' : 'Brouillon'}</Badge>;

export const projectsCfg: ResourceConfig = {
  title: 'Projets', singular: 'Projet', endpoint: 'projects',
  columns: [
    { key: 'title', label: 'Titre' },
    { key: 'category', label: 'Catégorie' },
    { key: 'status', label: 'Avancement', render: (r) => statusLabel[r.status as ProjectStatus] },
    { key: 'published', label: 'Visibilité', render: (r) => pub(!!r.published) },
  ],
  toggle: { key: 'published', on: true, off: false, onLabel: 'Publier', offLabel: 'Dépublier' },
  defaults: { title: '', slug: '', summary: '', problem: '', solution: '', features: [], category: '', status: 'in_progress', technologies: [], cover_url: '', screenshots: [], repo_url: '', demo_url: '', published: false, sort_order: 0 },
  fields: [
    { key: 'title', label: 'Titre', type: 'text' },
    { key: 'slug', label: 'Adresse (slug)', type: 'text', hint: 'Laisse vide pour la générer depuis le titre.' },
    { key: 'summary', label: 'Résumé', type: 'textarea' },
    { key: 'category', label: 'Catégorie', type: 'text' },
    { key: 'status', label: 'Avancement', type: 'select', options: [{ value: 'completed', label: 'Terminé' }, { value: 'in_progress', label: 'En cours' }, { value: 'experimental', label: 'Expérimental' }] },
    { key: 'technologies', label: 'Technologies', type: 'tags' },
    { key: 'problem', label: 'Problématique', type: 'textarea' },
    { key: 'solution', label: 'Solution', type: 'textarea' },
    { key: 'features', label: 'Fonctionnalités', type: 'lines' },
    { key: 'cover_url', label: 'Image de couverture', type: 'image' },
    { key: 'screenshots', label: 'Captures d\'écran (URLs)', type: 'lines', hint: 'Téléverse dans Médias puis colle les URLs.' },
    { key: 'repo_url', label: 'Lien du code', type: 'url' },
    { key: 'demo_url', label: 'Lien de la démo', type: 'url' },
    { key: 'sort_order', label: 'Ordre d\'affichage', type: 'number' },
    { key: 'published', label: 'Publié sur le site', type: 'bool' },
  ],
};

export const skillCategoriesCfg: ResourceConfig = {
  title: 'Catégories de compétences', singular: 'Catégorie', endpoint: 'skill-categories',
  columns: [{ key: 'name', label: 'Nom' }, { key: 'sort_order', label: 'Ordre' }],
  defaults: { name: '', sort_order: 0 },
  fields: [{ key: 'name', label: 'Nom', type: 'text' }, { key: 'sort_order', label: 'Ordre', type: 'number' }],
};

export const skillsCfg: ResourceConfig = {
  title: 'Compétences', singular: 'Compétence', endpoint: 'skills',
  columns: [{ key: 'name', label: 'Nom' }, { key: 'category', label: 'Catégorie', render: (r) => r.category?.name ?? '—' }, { key: 'sort_order', label: 'Ordre' }],
  defaults: { name: '', skill_category_id: null, sort_order: 0 },
  fields: [
    { key: 'name', label: 'Nom', type: 'text' },
    { key: 'skill_category_id', label: 'Catégorie', type: 'relation', relation: { endpoint: 'skill-categories', label: 'name' }, hint: 'Crée d\'abord les catégories si la liste est vide.' },
    { key: 'sort_order', label: 'Ordre', type: 'number' },
  ],
};

export const experiencesCfg: ResourceConfig = {
  title: 'Parcours', singular: 'Entrée', endpoint: 'experiences',
  columns: [{ key: 'type', label: 'Type', render: (r) => (r.type === 'education' ? 'Formation' : r.type === 'personal' ? 'Projet personnel' : 'Expérience') }, { key: 'title', label: 'Intitulé' }, { key: 'period', label: 'Période' }],
  defaults: { type: 'education', title: '', organization: '', period: '', description: '', sort_order: 0 },
  fields: [
    { key: 'type', label: 'Type', type: 'select', options: [{ value: 'education', label: 'Formation' }, { value: 'work', label: 'Expérience professionnelle' }, { value: 'personal', label: 'Projet personnel' }] },
    { key: 'title', label: 'Intitulé', type: 'text' },
    { key: 'organization', label: 'Établissement / entreprise', type: 'text' },
    { key: 'period', label: 'Période', type: 'text', hint: 'Exemple : 2024 – 2027' },
    { key: 'description', label: 'Description', type: 'textarea' },
    { key: 'sort_order', label: 'Ordre', type: 'number' },
  ],
};

export const postsCfg: ResourceConfig = {
  title: 'Blog', singular: 'Article', endpoint: 'posts',
  columns: [
    { key: 'title', label: 'Titre' },
    { key: 'category', label: 'Catégorie' },
    { key: 'status', label: 'Statut', render: (r) => pub(r.status === 'published') },
    { key: 'published_at', label: 'Publication', render: (r) => (r.published_at ? new Date(r.published_at).toLocaleString('fr-FR') : '—') },
  ],
  toggle: { key: 'status', on: 'published', off: 'draft', onLabel: 'Publier', offLabel: 'Dépublier' },
  defaults: { title: '', slug: '', excerpt: '', content: '', category: '', tags: [], cover_url: '', status: 'draft', published_at: null },
  fields: [
    { key: 'title', label: 'Titre', type: 'text' },
    { key: 'slug', label: 'Adresse (slug)', type: 'text', hint: 'Laisse vide pour la générer depuis le titre.' },
    { key: 'excerpt', label: 'Extrait', type: 'textarea' },
    { key: 'content', label: 'Contenu', type: 'markdown' },
    { key: 'category', label: 'Catégorie', type: 'text' },
    { key: 'tags', label: 'Tags', type: 'tags' },
    { key: 'cover_url', label: 'Image de couverture', type: 'image' },
    { key: 'status', label: 'Statut', type: 'select', options: [{ value: 'draft', label: 'Brouillon' }, { value: 'published', label: 'Publié' }] },
    { key: 'published_at', label: 'Date de publication', type: 'datetime', hint: 'Une date future programme la publication. Vide = maintenant.' },
  ],
};
