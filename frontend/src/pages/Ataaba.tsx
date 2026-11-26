import { useMemo, useState } from 'react';
import { usePageTitle } from '@/hooks/usePageTitle';
import './ataaba.css';

const departments = [
  {
    name: 'Matériaux',
    description: 'Les essentiels pour construire, rénover et aménager.',
    image: '/ataaba/images/construction.jpg',
    alt: 'Équipe travaillant sur un chantier de construction',
  },
  {
    name: 'Électroménager',
    description: 'Des équipements pratiques pour la maison au quotidien.',
    image: '/ataaba/images/kitchen.jpg',
    alt: 'Cuisine équipée avec appareils électroménagers',
  },
  {
    name: 'Électronique',
    description: 'Image, son et accessoires pour rester connecté.',
    image: '/ataaba/images/devices.jpg',
    alt: 'Ordinateurs et appareils mobiles sur un espace de travail',
  },
];

const catalog = [
  { category: 'Matériaux', title: 'Gros œuvre & structure', description: 'Les matériaux de base pour préparer vos projets de chantier.', image: '/ataaba/images/construction.jpg', alt: 'Matériaux et armatures sur un chantier', ref: '01' },
  { category: 'Matériaux', title: 'Finitions & aménagement', description: 'Des idées pour façonner et personnaliser vos espaces.', image: '/ataaba/images/finishes.jpg', alt: 'Intérieur aménagé avec finitions contemporaines', ref: '02' },
  { category: 'Électroménager', title: 'Cuisine & préparation', description: 'Les appareils indispensables pour cuisiner au quotidien.', image: '/ataaba/images/kitchen.jpg', alt: 'Cuisine moderne avec four et plaques de cuisson', ref: '03' },
  { category: 'Électroménager', title: 'Confort de la maison', description: 'Des équipements pensés pour le confort des pièces à vivre.', image: '/ataaba/images/interior.jpg', alt: 'Salon lumineux aménagé pour le confort', ref: '04' },
  { category: 'Électroménager', title: 'Équipement intérieur', description: 'Des solutions pratiques pour équiper chaque espace.', image: '/ataaba/images/living-room.jpg', alt: 'Canapé dans un séjour aménagé', ref: '05' },
  { category: 'Électronique', title: 'Image & équipements numériques', description: 'Des appareils pour les loisirs, le travail et la maison.', image: '/ataaba/images/devices.jpg', alt: 'Ordinateurs et appareils mobiles sur un espace de travail', ref: '06' },
  { category: 'Électronique', title: 'Audio & accessoires', description: 'Des équipements audio et accessoires électroniques.', image: '/ataaba/images/audio.jpg', alt: 'Écouteurs sans fil présentés dans leur boîtier', ref: '07' },
  { category: 'Électronique', title: 'Téléphonie & connectivité', description: 'Des appareils mobiles et accessoires du quotidien.', image: '/ataaba/images/devices.jpg', alt: 'Appareils numériques disposés sur une table de travail', ref: '08' },
];

const articles = [
  {
    category: 'MATÉRIAUX',
    title: 'Bien préparer ses achats avant un chantier',
    excerpt: 'Quelques vérifications simples aident à mieux organiser les travaux et les achats de matériaux.',
    image: '/ataaba/images/construction.jpg',
    alt: 'Chantier de construction avec matériaux préparés',
    readTime: '4 min',
    paragraphs: [
      'Avant de choisir des matériaux, clarifiez les étapes de votre projet et notez les dimensions utiles. Un plan, même simple, facilite les échanges avec les personnes qui réalisent les travaux et aide à éviter les achats en double.',
      'Pour les quantités, les normes et la compatibilité des matériaux, faites confirmer vos besoins par un professionnel du chantier. Les conditions de stockage et de livraison peuvent aussi compter, surtout lorsque plusieurs produits doivent être utilisés au même moment.',
      'Enfin, comparez les références proposées et vérifiez les caractéristiques qui correspondent à votre projet. Les prix et la disponibilité pouvant varier, demandez une confirmation avant de planifier vos achats.',
    ],
    checklist: ['Préparer les dimensions et le plan du projet', 'Faire confirmer les quantités par un professionnel', 'Vérifier les références, les délais et le stockage'],
  },
  {
    category: 'ÉLECTROMÉNAGER',
    title: 'Choisir ses appareils de cuisine avec méthode',
    excerpt: 'Dimensions, habitudes et installation : les bons repères pour comparer les équipements.',
    image: '/ataaba/images/kitchen.jpg',
    alt: 'Cuisine équipée avec four, plaques et plans de travail',
    readTime: '3 min',
    paragraphs: [
      'Commencez par mesurer l’espace disponible et repérer les prises, arrivées d’eau ou évacuations nécessaires. Les dimensions et les consignes d’installation du fabricant sont à vérifier avant de choisir un appareil.',
      'Pensez ensuite à votre usage réel : fréquence de préparation des repas, nombre de personnes au foyer et fonctions dont vous avez besoin. Une liste de priorités aide à comparer les appareils sans se laisser guider uniquement par leur apparence.',
      'Au moment de l’achat, consultez l’étiquette énergie et les informations du fabricant. Confirmez également la disponibilité, les conditions de garantie et les modalités de livraison ou d’installation auprès du vendeur.',
    ],
    checklist: ['Mesurer l’emplacement et les accès', 'Comparer les fonctions utiles et l’étiquette énergie', 'Vérifier garantie, livraison et installation'],
  },
  {
    category: 'ÉLECTRONIQUE',
    title: 'Choisir ses équipements électroniques',
    excerpt: 'Usage, compatibilité et garantie : les repères utiles avant de comparer les appareils.',
    image: '/ataaba/images/devices.jpg',
    alt: 'Ordinateurs portables et appareils mobiles utilisés en équipe',
    readTime: '3 min',
    paragraphs: [
      'Commencez par préciser l’usage principal : travail, communication, loisirs ou équipement de la maison. Les besoins ne sont pas les mêmes pour un appareil utilisé chaque jour que pour un équipement occasionnel.',
      'Vérifiez la compatibilité avec les accessoires et appareils que vous possédez déjà. Regardez aussi les caractéristiques utiles, l’autonomie ou la consommation selon le type de produit, ainsi que les conditions d’utilisation indiquées par le fabricant.',
      'Avant de décider, comparez les références, les garanties et les accessoires inclus. Les photos et familles de produits de cette vitrine sont illustratives : demandez confirmation pour les modèles réellement disponibles.',
    ],
    checklist: ['Définir l’usage prioritaire', 'Vérifier compatibilité et caractéristiques', 'Confirmer modèle, accessoires et garantie'],
  },
  {
    category: 'MAISON',
    title: 'Équiper une maison sans rien oublier',
    excerpt: 'Une approche par pièce permet de prioriser les achats et de maîtriser son budget.',
    image: '/ataaba/images/interior.jpg',
    alt: 'Salon lumineux et plantes d’intérieur',
    readTime: '4 min',
    paragraphs: [
      'Faites le tour de chaque pièce et notez ce qui est indispensable dès le départ. Séparer les besoins urgents des achats qui peuvent attendre permet d’organiser le projet étape par étape.',
      'Prenez les mesures des passages, escaliers et emplacements. C’est utile pour vérifier qu’un appareil ou un meuble pourra être installé sans difficulté. Pensez aussi aux besoins électriques et aux consignes du fabricant.',
      'Comparez les caractéristiques, les garanties et le coût d’utilisation des équipements. Avant de finaliser votre liste, demandez les tarifs et les disponibilités réels : les articles présentés ici servent d’exemples et ne constituent pas un inventaire de stock.',
    ],
    checklist: ['Prioriser les besoins par pièce', 'Vérifier les dimensions et les accès', 'Confirmer les tarifs et la disponibilité avant achat'],
  },
];

const filters = ['Tout voir', ...departments.map((department) => department.name)];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="ataaba-arrow">
      {diagonal ? <path d="M5 15 15 5M6 5h9v9" /> : <path d="M3 10h13m-5-5 5 5-5 5" />}
    </svg>
  );
}

function Photo({ src, alt, className, priority = false }: { src: string; alt: string; className: string; priority?: boolean }) {
  return <img className={className} src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} decoding="async" />;
}

export default function Ataaba() {
  usePageTitle('Ataaba — Vitrine commerciale', 'Matériaux, électroménager et électronique chez Ataaba.');
  const [activeFilter, setActiveFilter] = useState('Tout voir');
  const visibleCatalog = useMemo(
    () => catalog.filter((item) => activeFilter === 'Tout voir' || item.category === activeFilter),
    [activeFilter],
  );

  const chooseDepartment = (name: string) => {
    setActiveFilter(name);
    document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="ataaba-site">
      <header className="ataaba-header">
        <a className="ataaba-wordmark" href="#accueil" aria-label="Ataaba, accueil">
          <span className="ataaba-wordmark-symbol">A</span>
          <span>ATAABA<span className="ataaba-wordmark-dot">.</span></span>
        </a>
        <nav className="ataaba-nav" aria-label="Navigation principale">
          <a href="#univers">Nos univers</a>
          <a href="#catalogue">Sélection</a>
          <a href="#conseils">Conseils</a>
          <a href="#apropos">À propos</a>
        </nav>
        <a className="ataaba-header-cta" href="#catalogue">Découvrir <Arrow diagonal /></a>
      </header>

      <main>
        <section className="ataaba-hero" id="accueil">
          <div className="ataaba-hero-copy">
            <p className="ataaba-eyebrow"><span /> MATÉRIAUX · MAISON · ÉLECTRONIQUE</p>
            <h1>Tout pour vos projets, <em>au même endroit.</em></h1>
            <p className="ataaba-hero-text">
              Matériaux, électroménager et électronique : explorez les univers Ataaba et trouvez l’essentiel pour vos travaux et votre quotidien.
            </p>
            <div className="ataaba-hero-actions">
              <a className="ataaba-button ataaba-button-dark" href="#univers">Explorer nos univers <Arrow /></a>
              <a className="ataaba-text-link" href="#conseils">Lire nos conseils <Arrow diagonal /></a>
            </div>
            <p className="ataaba-price-note">Références, prix et disponibilités sur demande.</p>
          </div>

          <div className="ataaba-hero-visual" aria-label="Aperçu des univers matériaux, maison et électronique">
            <div className="ataaba-visual-card ataaba-visual-card-main">
              <Photo src="/ataaba/images/construction.jpg" alt="" className="ataaba-visual-photo" priority />
              <span className="ataaba-visual-number">01 / 03</span>
              <span className="ataaba-visual-title">Bâtir & aménager</span>
            </div>
            <div className="ataaba-visual-stack">
              <div className="ataaba-visual-card ataaba-visual-card-small">
                <Photo src="/ataaba/images/kitchen.jpg" alt="" className="ataaba-visual-photo" />
                <span className="ataaba-visual-title">Équiper la maison</span>
              </div>
              <div className="ataaba-visual-card ataaba-visual-card-small ataaba-visual-card-accent">
                <Photo src="/ataaba/images/devices.jpg" alt="" className="ataaba-visual-photo" />
                <span className="ataaba-visual-title">Image & technologie</span>
              </div>
            </div>
            <span className="ataaba-hero-stamp">BIENVENUE<br />CHEZ ATAABA</span>
          </div>
        </section>

        <section className="ataaba-univers ataaba-section" id="univers">
          <div className="ataaba-section-heading">
            <div>
              <p className="ataaba-eyebrow">TROUVEZ VOTRE UNIVERS</p>
              <h2>De l’idée à la réalisation.</h2>
            </div>
            <p>Matériaux, équipement de la maison et électronique : parcourez les grandes familles de produits.</p>
          </div>
          <div className="ataaba-department-grid">
            {departments.map((department, index) => (
              <button
                className="ataaba-department"
                key={department.name}
                onClick={() => chooseDepartment(department.name)}
                type="button"
              >
                <span className="ataaba-department-art">
                  <Photo src={department.image} alt={department.alt} className="ataaba-department-photo" />
                </span>
                <span className="ataaba-department-index">0{index + 1} / 03</span>
                <span className="ataaba-department-title">{department.name}</span>
                <span className="ataaba-department-description">{department.description}</span>
                <span className="ataaba-department-link">Explorer la sélection <Arrow /></span>
              </button>
            ))}
          </div>
        </section>

        <section className="ataaba-catalog ataaba-section" id="catalogue">
          <div className="ataaba-section-heading">
            <div>
              <p className="ataaba-eyebrow">LA SÉLECTION ATAABA</p>
              <h2>Des idées pour chaque projet.</h2>
            </div>
            <p>Découvrez les familles de produits. Demandez les tarifs et les disponibilités en magasin.</p>
          </div>
          <div className="ataaba-filter-list" role="group" aria-label="Filtrer par univers">
            {filters.map((filter) => (
              <button
                key={filter}
                className={activeFilter === filter ? 'ataaba-filter is-active' : 'ataaba-filter'}
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
                type="button"
              >
                {filter}
              </button>
            ))}
          </div>
          <div className="ataaba-catalog-grid">
            {visibleCatalog.map((item) => (
              <article className="ataaba-product-card" key={item.ref}>
                <Photo src={item.image} alt={item.alt} className="ataaba-product-photo" />
                <div className="ataaba-product-meta"><span>{item.category}</span><span>{item.ref}</span></div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="ataaba-product-bottom">
                  <span>Prix sur demande</span>
                  <span className="ataaba-product-arrow" aria-hidden="true"><Arrow diagonal /></span>
                </div>
              </article>
            ))}
          </div>
          <p className="ataaba-catalog-note">Photos et familles de produits illustratives — les références exactes et disponibilités sont à confirmer auprès d’Ataaba.</p>
        </section>

        <section className="ataaba-advice ataaba-section" id="conseils">
          <div className="ataaba-section-heading">
            <div>
              <p className="ataaba-eyebrow">GUIDES & INSPIRATIONS</p>
              <h2>Quelques repères avant de choisir.</h2>
            </div>
            <p>Des conseils généraux pour préparer vos achats de matériaux, d’équipements et d’électronique.</p>
          </div>
          <div className="ataaba-article-grid">
            {articles.map((article, index) => (
              <article className="ataaba-article-card" key={article.title}>
                <Photo src={article.image} alt={article.alt} className="ataaba-article-photo" />
                <div className="ataaba-article-content">
                  <div className="ataaba-article-meta"><span>{article.category}</span><span>{article.readTime} de lecture</span></div>
                  <h3>{article.title}</h3>
                  <p className="ataaba-article-excerpt">{article.excerpt}</p>
                  <details className="ataaba-article-details">
                    <summary><span>Lire le conseil</span><Arrow diagonal /></summary>
                    <div className="ataaba-article-body">
                      {article.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                      <strong>À retenir</strong>
                      <ul>{article.checklist.map((tip) => <li key={tip}>{tip}</li>)}</ul>
                    </div>
                  </details>
                  <span className="ataaba-article-number">CONSEIL 0{index + 1}</span>
                </div>
              </article>
            ))}
          </div>
          <p className="ataaba-advice-note">Ces guides sont informatifs et ne remplacent pas les consignes des fabricants ni l’avis d’un professionnel qualifié.</p>
        </section>

        <section className="ataaba-visit ataaba-section">
          <div>
            <p className="ataaba-eyebrow">PRÉPAREZ VOTRE PROJET</p>
            <h2>Une bonne visite commence par les bonnes questions.</h2>
          </div>
          <div className="ataaba-visit-steps">
            <article><span>01</span><h3>Notez vos besoins</h3><p>Type de travaux ou d’équipement, dimensions et usages prioritaires.</p></article>
            <article><span>02</span><h3>Comparez les options</h3><p>Caractéristiques, compatibilité, garantie et conditions d’installation.</p></article>
            <article><span>03</span><h3>Confirmez en magasin</h3><p>Prix, disponibilité et références exactes sont à vérifier auprès d’Ataaba.</p></article>
          </div>
        </section>

        <section className="ataaba-about" id="apropos">
          <div className="ataaba-about-mark" aria-hidden="true">A.</div>
          <div className="ataaba-about-copy">
            <p className="ataaba-eyebrow">ATAABA</p>
            <h2>Construire, équiper, connecter.</h2>
            <p>
              Une vitrine pour découvrir les matériaux, les appareils pour la maison et les équipements électroniques réunis dans les univers Ataaba.
            </p>
          </div>
          <a className="ataaba-button ataaba-button-light" href="#univers">Parcourir les univers <Arrow /></a>
        </section>
      </main>

      <footer className="ataaba-footer">
        <a className="ataaba-wordmark" href="#accueil"><span className="ataaba-wordmark-symbol">A</span><span>ATAABA<span className="ataaba-wordmark-dot">.</span></span></a>
        <p>Matériaux · Électroménager · Électronique</p>
        <span>Prix et disponibilités sur demande.</span>
        <a className="ataaba-photo-credit" href="https://unsplash.com" target="_blank" rel="noopener noreferrer">Photos illustratives : Unsplash</a>
      </footer>
    </div>
  );
}
