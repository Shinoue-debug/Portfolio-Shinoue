import { useMemo, useState } from 'react';
import { usePageTitle } from '@/hooks/usePageTitle';
import './surveillance-maritime.css';

const metrics = [
  { label: 'Température de l’air', value: '28.4', unit: '°C', layer: 'Atmosphère', code: 'AIR' },
  { label: 'Humidité relative', value: '68', unit: '%', layer: 'Atmosphère', code: 'HR' },
  { label: 'Vitesse du vent', value: '16', unit: 'km/h', layer: 'Atmosphère', code: 'VENT' },
  { label: 'Pression atmosphérique', value: '1012', unit: 'hPa', layer: 'Atmosphère', code: 'PRES' },
  { label: 'Température de l’eau', value: '24.8', unit: '°C', layer: 'Océan', code: 'EAU' },
  { label: 'Hauteur de houle', value: '0.7', unit: 'm', layer: 'Océan', code: 'HOULE' },
];

const sensors = [
  { id: 'CAP-01', name: 'Station côtière A', measures: 'Air · humidité · vent', zone: 'Zone A' },
  { id: 'CAP-02', name: 'Bouée de mesure B', measures: 'Eau · houle', zone: 'Zone B' },
  { id: 'CAP-03', name: 'Station côtière C', measures: 'Air · pression · vent', zone: 'Zone C' },
];

const periods = {
  '6 h': { values: [12, 14, 13, 17, 15, 19], labels: ['08h', '09h', '10h', '11h', '12h', '13h'] },
  '24 h': { values: [9, 12, 10, 15, 13, 19], labels: ['00h', '04h', '08h', '12h', '16h', '20h'] },
  '7 jours': { values: [10, 13, 11, 16, 14, 18], labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'] },
};

type Period = keyof typeof periods;
const layers = ['Tous', 'Atmosphère', 'Océan'];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M4 10h12m-5-5 5 5-5 5" />
    </svg>
  );
}

function WindChart({ period }: { period: Period }) {
  const series = periods[period];
  const points = useMemo(() => {
    const min = Math.min(...series.values) - 2;
    const max = Math.max(...series.values) + 2;
    return series.values.map((value, index) => {
      const x = 52 + index * 112;
      const y = 172 - ((value - min) / (max - min)) * 112;
      return { x, y, value, label: series.labels[index] };
    });
  }, [series]);
  const line = points.map(({ x, y }) => `${x},${y}`).join(' ');

  return (
    <svg className="marine-chart" viewBox="0 0 660 230" role="img" aria-label={`Graphique de vitesse du vent simulée sur ${period}`}>
      <defs>
        <linearGradient id="marine-chart-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#28a7a5" stopOpacity=".25" />
          <stop offset="100%" stopColor="#28a7a5" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[55, 95, 135, 175].map((y) => <line className="marine-chart-grid" key={y} x1="48" x2="630" y1={y} y2={y} />)}
      <polygon className="marine-chart-area" points={`52,184 ${line} 612,184`} />
      <polyline className="marine-chart-line" points={line} />
      {points.map((point) => (
        <g key={point.label}>
          <circle className="marine-chart-dot" cx={point.x} cy={point.y} r="4" />
          <text className="marine-chart-value" x={point.x} y={point.y - 12} textAnchor="middle">{point.value}</text>
          <text className="marine-chart-label" x={point.x} y="211" textAnchor="middle">{point.label}</text>
        </g>
      ))}
    </svg>
  );
}

function SensorMap() {
  return (
    <svg className="marine-map-svg" viewBox="0 0 600 330" role="img" aria-label="Schéma illustratif de trois points de mesure maritimes non géolocalisés">
      <defs>
        <pattern id="marine-map-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" stroke="#234757" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="600" height="330" fill="#0c2b3b" />
      <rect width="600" height="330" fill="url(#marine-map-grid)" />
      <path className="marine-map-land" d="M0 0h210c-10 38 23 51 9 85-14 32-1 48 34 61 39 15 34 43 2 58-38 23-61 34-57 71 3 23-18 37-41 55H0z" />
      <path className="marine-map-route" d="M207 89c87-17 108 88 199 75s86 59 153 85" />
      <g className="marine-map-node marine-map-node-a">
        <circle cx="238" cy="91" r="13" /><circle className="marine-map-core" cx="238" cy="91" r="4" />
        <text x="258" y="88">POINT A</text><text className="marine-map-sub" x="258" y="103">CAP-01</text>
      </g>
      <g className="marine-map-node marine-map-node-b">
        <circle cx="405" cy="164" r="13" /><circle className="marine-map-core" cx="405" cy="164" r="4" />
        <text x="425" y="161">POINT B</text><text className="marine-map-sub" x="425" y="176">CAP-02</text>
      </g>
      <g className="marine-map-node marine-map-node-c">
        <circle cx="550" cy="250" r="13" /><circle className="marine-map-core" cx="550" cy="250" r="4" />
        <text x="475" y="282">POINT C · CAP-03</text>
      </g>
      <text className="marine-map-label" x="29" y="297">SCHÉMA CONCEPTUEL · SANS COORDONNÉES RÉELLES</text>
    </svg>
  );
}

export default function SurveillanceMaritime() {
  usePageTitle('Surveillance maritime — Capteurs météo', 'Tableau de bord conceptuel avec mesures météo simulées, sans connexion à des capteurs réels.');
  const [activeLayer, setActiveLayer] = useState('Tous');
  const [period, setPeriod] = useState<Period>('24 h');
  const visibleMetrics = useMemo(
    () => metrics.filter((metric) => activeLayer === 'Tous' || metric.layer === activeLayer),
    [activeLayer],
  );

  return (
    <div className="marine-site">
      <header className="marine-header">
        <a className="marine-brand" href="#overview" aria-label="Surveillance maritime, accueil">
          <span className="marine-brand-mark" aria-hidden="true">≈</span>
          <span><strong>VEILLE</strong><small>MARITIME · MÉTÉO</small></span>
        </a>
        <nav className="marine-nav" aria-label="Navigation du tableau de bord">
          <a href="#overview">Vue d’ensemble</a>
          <a href="#carte">Carte des capteurs</a>
          <a href="#capteurs">Capteurs</a>
          <a href="#historique">Historique</a>
        </nav>
        <span className="marine-demo-chip"><i /> MODE DÉMO</span>
      </header>

      <main className="marine-main" id="overview">
        <div className="marine-warning" role="note">
          <span className="marine-warning-icon" aria-hidden="true">!</span>
          <p><strong>Données fictives de démonstration.</strong> Aucun capteur réel n’est connecté. Ne pas utiliser pour la navigation ni pour une décision de sécurité.</p>
        </div>

        <section className="marine-heading">
          <div>
            <p className="marine-eyebrow">CENTRE DE VEILLE · APERÇU</p>
            <h1>Conditions maritimes</h1>
            <p>Un aperçu d’interface pour la visualisation de mesures météo côtières.</p>
          </div>
          <div className="marine-updated"><span className="marine-status-dot" /> Mise à jour simulée <strong>13:42</strong></div>
        </section>

        <section className="marine-metrics-section" aria-label="Mesures météo de démonstration">
          <div className="marine-section-top">
            <div>
              <p className="marine-eyebrow">MESURES DE DÉMONSTRATION</p>
              <h2>Vue synthétique</h2>
            </div>
            <div className="marine-layer-filters" role="group" aria-label="Filtrer les mesures">
              {layers.map((layer) => (
                <button key={layer} className={activeLayer === layer ? 'is-active' : ''} onClick={() => setActiveLayer(layer)} aria-pressed={activeLayer === layer} type="button">
                  {layer}
                </button>
              ))}
            </div>
          </div>
          <div className="marine-metric-grid">
            {visibleMetrics.map((metric) => (
              <article className="marine-metric-card" key={metric.code}>
                <div className="marine-metric-top"><span className="marine-metric-code">{metric.code}</span><span className="marine-measure-tag">SIMULÉ</span></div>
                <p>{metric.label}</p>
                <strong>{metric.value}<small>{metric.unit}</small></strong>
                <span className="marine-metric-foot">{metric.layer} · valeur indicative</span>
              </article>
            ))}
          </div>
        </section>

        <div className="marine-dashboard-grid">
          <section className="marine-panel marine-chart-panel" id="historique">
            <div className="marine-panel-heading">
              <div><p className="marine-eyebrow">TENDANCE SIMULÉE</p><h2>Vitesse du vent</h2></div>
              <div className="marine-periods" role="group" aria-label="Période du graphique">
                {(Object.keys(periods) as Period[]).map((range) => (
                  <button key={range} className={period === range ? 'is-active' : ''} onClick={() => setPeriod(range)} aria-pressed={period === range} type="button">{range}</button>
                ))}
              </div>
            </div>
            <div className="marine-chart-summary"><strong>16 <small>km/h</small></strong><span>Valeur de démonstration</span></div>
            <WindChart period={period} />
            <p className="marine-chart-note">Série fictive générée pour illustrer le graphique; aucune mesure météorologique n’est reçue.</p>
          </section>

          <section className="marine-panel marine-map-panel" id="carte">
            <div className="marine-panel-heading">
              <div><p className="marine-eyebrow">RÉSEAU ILLUSTRATIF</p><h2>Points de mesure</h2></div>
              <span className="marine-map-count">03 POINTS · DÉMO</span>
            </div>
            <SensorMap />
            <p className="marine-chart-note">Schéma non géographique : les points ne représentent pas des stations réelles.</p>
          </section>
        </div>

        <section className="marine-bottom-grid" id="capteurs">
          <div className="marine-panel marine-sensors-panel">
            <div className="marine-panel-heading">
              <div><p className="marine-eyebrow">INVENTAIRE D’EXEMPLE</p><h2>Capteurs</h2></div>
              <span className="marine-map-count">3 SIMULÉS</span>
            </div>
            <div className="marine-sensor-list">
              {sensors.map((sensor) => (
                <article className="marine-sensor-row" key={sensor.id}>
                  <span className="marine-sensor-icon" aria-hidden="true">⌁</span>
                  <div className="marine-sensor-name"><strong>{sensor.name}</strong><span>{sensor.id} · {sensor.measures}</span></div>
                  <span className="marine-sensor-zone">{sensor.zone}</span>
                  <span className="marine-sensor-state"><i /> Démo</span>
                </article>
              ))}
            </div>
          </div>

          <aside className="marine-panel marine-events-panel">
            <div className="marine-panel-heading">
              <div><p className="marine-eyebrow">JOURNAL FICTIF</p><h2>Événements</h2></div>
              <span className="marine-event-count">02</span>
            </div>
            <article className="marine-event-row"><span>13:42</span><p><strong>Transmission de test</strong><small>Station côtière A · simulation</small></p><i>DEMO</i></article>
            <article className="marine-event-row"><span>13:15</span><p><strong>Lecture périodique</strong><small>Bouée de mesure B · simulation</small></p><i>DEMO</i></article>
            <p className="marine-event-note">Ces événements sont des exemples d’interface, pas des alertes réelles.</p>
          </aside>
        </section>
      </main>

      <footer className="marine-footer">
        <span>VEILLE MARITIME · CAPTEURS MÉTÉO</span>
        <span>Interface de démonstration · aucune donnée réelle</span>
        <a href="/projects/surveillance-maritime">Retour à la fiche projet <ArrowIcon /></a>
      </footer>
    </div>
  );
}
