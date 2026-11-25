# API REST — SHINOUE

Toutes les réponses JSON sont enveloppées : `{ "data": … }`. Erreurs de validation : HTTP 422 `{ "message", "errors": { champ: [..] } }`.
Authentification admin : cookie de session Laravel Sanctum + jeton CSRF (`GET /sanctum/csrf-cookie`, en-tête `X-XSRF-TOKEN`).

## Public
| Méthode | Route | Description |
|---|---|---|
| GET | /api/profile | Profil public |
| GET | /api/projects | Projets publiés |
| GET | /api/projects/{slug} | Détail d'un projet publié (404 sinon) |
| GET | /api/skills | Catégories avec leurs compétences |
| GET | /api/experiences | Formations et expériences |
| GET | /api/posts | Articles publiés (date de publication atteinte) |
| GET | /api/posts/{slug} | Article complet |
| POST | /api/messages | Formulaire de contact (5 requêtes/min) |
| POST | /api/assistant | Shinoue AI : `{messages:[{role,content}]}` → `{reply, fallback}` (20 requêtes/min) |

## Admin (session requise)
| Méthode | Route | Description |
|---|---|---|
| POST | /api/admin/login | `{email,password}` (5 requêtes/min) |
| POST | /api/admin/logout | Déconnexion |
| GET | /api/admin/me | Utilisateur connecté |
| GET | /api/admin/stats | Compteurs, messages par mois, activité récente |
| GET, PUT | /api/admin/profile | Lecture / mise à jour du profil |
| GET, POST, PUT/{id}, DELETE/{id} | /api/admin/projects, skill-categories, skills, experiences, posts | CRUD complet |
| GET, PUT/{id}, DELETE/{id} | /api/admin/messages | `PUT {read: bool}` marque lu / non lu |
| GET, POST, DELETE/{id} | /api/admin/media | Téléversement `file` (jpg, png, webp, gif ; 4 Mo) |
