import { Link } from 'react-router-dom';
import { usePageTitle } from '@/hooks/usePageTitle';
import './sen-star-net.css';

export default function SenStarNet() {
  usePageTitle('Sen StarNet — Concept de réseau intelligent', 'Présentation conceptuelle de Sen StarNet, autour de la connectivité et de la sécurité réseau.');

  return (
    <div className="starnet-page">
      <header className="starnet-header">
        <a className="starnet-brand" href="#accueil" aria-label="Sen StarNet, accueil">
          <span className="starnet-brand-icon">S</span>
          <span>SEN <strong>STARNET</strong></span>
        </a>
        <nav aria-label="Navigation principale">
          <a href="#vision">Vision</a>
          <a href="#principes">Principes</a>
        </nav>
        <Link className="starnet-back-link" to="/projects/sen-star-net">Fiche projet <span aria-hidden="true">↗</span></Link>
      </header>

      <main>
        <section className="starnet-hero" id="accueil">
          <div className="starnet-hero-copy">
            <p className="starnet-kicker"><span /> CONCEPT EXPÉRIMENTAL</p>
            <h1>Connecter les idées.<br /><em>Protéger les échanges.</em></h1>
            <p className="starnet-intro">
              Sen StarNet est un concept de réseau intelligent au Sénégal, axé sur la connectivité et la sécurité.
            </p>
            <a className="starnet-cta" href="#vision">Découvrir la vision <span aria-hidden="true">↓</span></a>
          </div>
          <div className="starnet-network" role="img" aria-label="Illustration conceptuelle d’un réseau de nœuds connectés">
            <div className="starnet-network-top"><span>APERÇU DU CONCEPT</span><span className="starnet-live"><i /> SCHÉMA SIMULÉ</span></div>
            <svg viewBox="0 0 600 390" aria-hidden="true">
              <defs>
                <pattern id="star-grid" width="32" height="32" patternUnits="userSpaceOnUse">
                  <circle cx="1" cy="1" r="1" fill="#43534d" />
                </pattern>
                <filter id="star-glow" x="-100%" y="-100%" width="300%" height="300%">
                  <feGaussianBlur stdDeviation="7" result="blur" />
                  <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
              </defs>
              <rect width="600" height="390" fill="url(#star-grid)" />
              <path className="starnet-link starnet-link-main" d="M111 199 265 110 404 181 493 91M265 110 294 287 404 181M111 199 294 287 493 91" />
              <path className="starnet-link starnet-link-dash" d="M111 199 404 181M265 110 493 91" />
              <g className="starnet-node starnet-node-center" filter="url(#star-glow)">
                <circle cx="294" cy="287" r="21" />
                <circle className="starnet-node-core" cx="294" cy="287" r="6" />
              </g>
              <g className="starnet-node"><circle cx="111" cy="199" r="14" /><circle className="starnet-node-core" cx="111" cy="199" r="4" /></g>
              <g className="starnet-node"><circle cx="265" cy="110" r="14" /><circle className="starnet-node-core" cx="265" cy="110" r="4" /></g>
              <g className="starnet-node"><circle cx="404" cy="181" r="14" /><circle className="starnet-node-core" cx="404" cy="181" r="4" /></g>
              <g className="starnet-node"><circle cx="493" cy="91" r="14" /><circle className="starnet-node-core" cx="493" cy="91" r="4" /></g>
              <text x="78" y="235">NŒUD 01</text>
              <text x="235" y="80">NŒUD 02</text>
              <text x="376" y="217">NŒUD 03</text>
              <text x="461" y="62">NŒUD 04</text>
              <text className="starnet-hub-label" x="262" y="333">CENTRE DU CONCEPT</text>
            </svg>
            <div className="starnet-network-bottom"><span>CONNECTIVITÉ</span><span>·</span><span>SÉCURITÉ</span><span>·</span><span>VISION</span></div>
          </div>
        </section>

        <section className="starnet-vision" id="vision">
          <div className="starnet-section-index">01 — LA VISION</div>
          <div>
            <h2>Un concept à explorer,<br /><em>pas un service déployé.</em></h2>
            <p>
              Cette page présente l’idée générale de Sen StarNet à partir des informations disponibles dans le portfolio. Le schéma est illustratif : aucun réseau réel, équipement ou service en ligne n’est connecté à cette démonstration.
            </p>
          </div>
        </section>

        <section className="starnet-principles" id="principes">
          <div className="starnet-principles-heading">
            <div className="starnet-section-index">02 — LES AXES DU CONCEPT</div>
            <h2>Deux priorités.<br /><em>Une même vision.</em></h2>
          </div>
          <div className="starnet-principle-grid">
            <article>
              <span className="starnet-card-number">01</span>
              <div className="starnet-principle-icon" aria-hidden="true">↗</div>
              <h3>Connectivité</h3>
              <p>Imaginer des échanges plus accessibles entre les différents points d’un réseau.</p>
            </article>
            <article>
              <span className="starnet-card-number">02</span>
              <div className="starnet-principle-icon starnet-shield" aria-hidden="true">◇</div>
              <h3>Sécurité</h3>
              <p>Placer la protection des communications au cœur de la réflexion sur le réseau.</p>
            </article>
          </div>
        </section>

        <section className="starnet-disclaimer">
          <span className="starnet-disclaimer-mark" aria-hidden="true">i</span>
          <div>
            <strong>Page de présentation conceptuelle</strong>
            <p>Cette démonstration ne fournit pas d’accès Internet et ne représente pas une infrastructure opérationnelle.</p>
          </div>
          <Link to="/projects/sen-star-net">Retour à la fiche <span aria-hidden="true">↗</span></Link>
        </section>
      </main>

      <footer className="starnet-footer">
        <a className="starnet-brand" href="#accueil"><span className="starnet-brand-icon">S</span><span>SEN <strong>STARNET</strong></span></a>
        <span>Concept expérimental · Sénégal</span>
      </footer>
    </div>
  );
}
