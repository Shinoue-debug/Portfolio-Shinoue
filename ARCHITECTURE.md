# SHINOUE — Architecture

## Arborescence cible
```
shinoue/
├─ frontend/                  React + Vite + TS + Tailwind + Framer Motion   ✅ socle livré
│  └─ src/
│     ├─ components/ui/       Button, Card, Badge, Skeleton, StateView, Container   ✅
│     ├─ components/layout/   Header, Footer, PublicLayout, ThemeToggle              ✅
│     ├─ context/             Theme, Profile                                         ✅
│     ├─ hooks/               useApi (loading / erreur / reload)                     ✅
│     ├─ lib/                 api.ts (CSRF Sanctum), types.ts, nav.ts                ✅
│     ├─ pages/               Home ✅, Projects ✅, NotFound ✅
│     │                       About, Skills, Experience, Blog, Contact, ProjectDetail, PostDetail  ⏳
│     ├─ admin/               Login, Dashboard, CRUD (projets, compétences, blog, messages, profil, médias) ⏳
│     └─ features/assistant/  Bouton flottant + fenêtre de chat Shinoue AI ⏳
├─ backend/                   Laravel 11 + Sanctum (SPA, cookies + CSRF) ⏳
│  ├─ app/Http/Controllers/{Public,Admin}/
│  ├─ app/Http/Requests/      validation serveur
│  ├─ app/Models/             Profile, Project, Skill, SkillCategory, Post, Category, Tag, Message, Media, User
│  ├─ app/Services/Assistant/ appel LLM côté serveur + mode de secours
│  ├─ database/{migrations,seeders}/
│  └─ routes/api.php
├─ README.md  .env.example  docs/api.md
```

## Contrat REST (enveloppe `{ "data": … }`)
Public : `GET /api/profile`, `/projects`, `/projects/{slug}`, `/skills`, `/experiences`, `/posts?search=&category=`, `/posts/{slug}`, `POST /api/messages`, `POST /api/assistant`
Admin (`auth:sanctum`) : `POST /api/admin/login|logout`, `GET /api/admin/stats`, CRUD `/api/admin/{projects,skills,posts,media,profile}`, `/api/admin/messages` (lu/non lu, suppression)

## Principes
- Tout contenu vient de la base : le site public lit uniquement l'API.
- Admin : aucun identifiant en dur ; premier compte créé via commande artisan.
- Sécurité : Sanctum + CSRF, FormRequests, Eloquent (injections SQL), échappement React (XSS), validation MIME des uploads, rate limiting.
- Déploiement : frontend sur Vercel/Netlify, backend Laravel + MySQL sur hébergement PHP (pas GitHub Pages).

## Direction artistique
Cormorant Garamond (titres) + Hanken Grotesk (texte). Crème #FAF4EC, blanc cassé #FFFBF6, noir profond #181211, vieux rose #A46C76, rose poudré #F0D6D9, accent lumineux #FFB8C6 ; équivalents sombres dans `styles.css`. Portrait en arche, mouvement d'entrée unique sur l'accueil.
