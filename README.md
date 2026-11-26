# SHINOUE — Portfolio Full-Stack

Frontend **React + Vite + TypeScript + Tailwind + Framer Motion**, backend **Laravel 13 (API REST + Sanctum)**, base **MySQL**.
Tout le contenu public (profil, projets, compétences, parcours, blog) est lu depuis la base et administré depuis `/admin`. `php artisan migrate --seed` ajoute le profil, les compétences, le parcours, 12 fiches de projets initiales et trois articles de blog publiés. Les projets incluent ceux du portfolio historique `Portfolio-Shinoue` et les projets issus des dépôts publics. Ataaba est regroupé avec la fiche « Site vitrine — Entreprise technologique » ; Teranga Blog reste marqué « en cours ». Le répertoire de contacts historique est représenté par sa version Flask ; les dépôts vides et les portfolios doublons ne sont pas ajoutés comme projets distincts.

## Projets à découvrir
- **Répertoire téléphonique — gérer ses contacts simplement** : application Flask pour retrouver, classer et gérer ses contacts. [Code source](https://github.com/Shinoue-debug/-repertoire-t-l-phonie-) · [Lien du site](https://shinoue-debug.github.io/-repertoire-t-l-phonie-/)
- **Compteur de personnes — Tableau de bord IoT** : prototype Arduino et Flask avec aperçu d’interface statique (valeurs fictives). [Code source](https://github.com/Shinoue-debug/comptage) · [Aperçu de l’interface](https://shinoue-debug.github.io/comptage/)
- **Poubelle intelligente — Prototype IoT** : interface d’ouverture sans contact en démonstration simulée. [Code source](https://github.com/Shinoue-debug/Poubelle-Intelligente) · [Aperçu de l’interface](https://shinoue-debug.github.io/Poubelle-Intelligente/)
- **Sen StarNet — Concept de réseau intelligent** : aperçu conceptuel sur la connectivité et la sécurité, sans réseau opérationnel.
- **Surveillance maritime — Capteurs météo** : tableau de bord de démonstration avec mesures simulées; ne pas utiliser pour la navigation ou la sécurité.
- **Site vitrine — Entreprise technologique (Ataaba)** : vitrine intégrée avec catalogue illustré de huit familles et quatre guides pratiques. Photos et articles sont indicatifs; prix, stock et coordonnées restent à confirmer.
- **Projet OpenSSL — Cryptographie** : atelier navigateur pour encoder et décoder du texte en Base64, hexadécimal et URL. Ces encodages ne chiffrent pas les données.
- **Natur’Hair — Soin capillaire naturel** : [Lien du site](https://natur-hair-site.vercel.app/) · [Code source](https://github.com/Shinoue-debug/natur-hair-site).

```
shinoue/
├─ frontend/   application React (site public + dashboard /admin + assistant Shinoue AI)
├─ backend/    fichiers Laravel du projet (migrations, modèles, contrôleurs, routes, config)
├─ docs/api.md contrat de l'API REST
└─ scripts/install-backend.sh
```

## Prérequis
Node 18+, PHP 8.3+, Composer, MySQL 8 (ou MariaDB 10.6+).

## Installation

### 1. Backend
```bash
./scripts/install-backend.sh          # crée le squelette Laravel et y fusionne backend/
cd backend
# édite .env : DB_DATABASE, DB_USERNAME, DB_PASSWORD (crée la base MySQL « shinoue » avant)
php artisan install:api               # installe Sanctum (accepte la migration proposée)
php artisan migrate --seed             # crée les tables, le profil initial et les projets GitHub
php artisan portfolio:create-admin    # crée ton compte admin (aucun identifiant en dur)
php artisan storage:link
php artisan serve                     # http://localhost:8000
```

### 2. Frontend
```bash
cd frontend
npm install
npm run dev                           # http://localhost:5173 (proxy vers Laravel)
```

### 3. Premiers pas
1. Ouvre http://localhost:5173/admin/login et connecte-toi. Il n’existe pas d’identifiants par défaut : crée le compte avec `php artisan portfolio:create-admin`.
2. **Profil** : nom, titre, accroche, présentation, objectifs, portrait, contacts.
3. Les 12 projets initiaux sont préchargés et publiés ; Teranga Blog reste signalé « en cours ». Tu peux les modifier depuis **Projets**. Sur chaque fiche, le code source et, lorsqu'un lien de démonstration existe, le **Lien du site** sont affichés côte à côte. Les aperçus Sen StarNet et Ataaba sont des pages intégrées au frontend; Sen StarNet reste un concept, pas un réseau opérationnel. L’atelier OpenSSL fonctionne localement dans le navigateur et n’effectue aucun chiffrement. L’aperçu du compteur est statique et montre des valeurs fictives; le comptage réel requiert le serveur Flask et l’Arduino connectés localement. Le blog contient trois articles initiaux modifiables depuis **Blog**. Tu peux aussi gérer le **Profil**, les **Catégories de compétences**, les **Compétences** et le **Parcours**.
4. Les projets et articles non publiés restent invisibles sur le site public. Une date future programme la publication d'un article.

## Assistant Shinoue AI
Renseigne `LLM_API_KEY` (et éventuellement `LLM_MODEL`) dans `backend/.env`. La clé ne quitte jamais le serveur. L'assistant n'utilise que les données publiées en base ; sans clé ou si le service échoue, des réponses prédéfinies construites depuis ces mêmes données prennent le relais.

## Sécurité
Sanctum (session + CSRF), validation Laravel côté serveur et contrôles côté client, requêtes Eloquent paramétrées (injections SQL), rendu React sans HTML brut et Markdown maison sans `dangerouslySetInnerHTML` (XSS), mots de passe hachés (bcrypt), limitation de débit sur login/contact/assistant, uploads validés par contenu (images uniquement, SVG exclu), champ piège anti-robots sur le formulaire de contact, secrets dans `.env`.

## Déploiement
- **Frontend** (Vercel, Netlify…) : `npm run build`, dossier `dist/`. Redirections SPA incluses (`vercel.json`, `public/_redirects`). Variables : `VITE_API_URL=https://api.exemple.com/api`, `VITE_BACKEND_URL=https://api.exemple.com`.
- **Backend** (hébergement PHP + MySQL avec accès aux commandes Artisan) : `composer install --no-dev --optimize-autoloader`, `php artisan migrate --seed --force`, `php artisan storage:link`, `php artisan config:cache route:cache`. Pointe le domaine vers `public/`.
- **InfinityFree / MySQL** : renseigne dans `backend/.env` le nom complet de la base, l'utilisateur et l'hôte MySQL affichés dans le panneau. Le mot de passe reste uniquement dans `backend/.env` ; ne publie jamais ce fichier sur GitHub. La base créée est vide jusqu'à l'exécution des migrations et du seeder. Vérifie que l'offre choisie permet d'exécuter Laravel et ses commandes Artisan avant le déploiement.
- **Cookies de session** : héberge front et API sur le même domaine parent (`exemple.com` et `api.exemple.com`) et règle dans `.env` : `APP_ENV=production`, `APP_DEBUG=false`, `APP_URL=https://api.exemple.com`, `SESSION_DOMAIN=.exemple.com`, `SESSION_SECURE_COOKIE=true`, `SANCTUM_STATEFUL_DOMAINS=exemple.com`, `CORS_ALLOWED_ORIGINS=https://exemple.com`.
- GitHub Pages ne peut pas héberger le backend : il ne sert que pour des sites statiques.
