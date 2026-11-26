<?php

namespace Database\Seeders;

use App\Models\Project;
use Illuminate\Database\Seeder;

class ProjectSeeder extends Seeder
{
    public function run(): void
    {
        $legacyDemoUrl = 'https://shinoue-debug.github.io/Portfolio-Shinoue/projets.html';
        $projects = [
            [
                'slug' => 'natur-hair',
                'title' => 'Natur’Hair — Soin capillaire naturel',
                'summary' => 'Site vitrine et parcours de commande pour un baume capillaire multi-usage au karité et aux huiles naturelles.',
                'problem' => 'Présenter un soin capillaire naturel et guider les visiteurs de la découverte du produit jusqu’à la commande.',
                'solution' => 'Une page marketing responsive qui rassemble les bénéfices, les ingrédients, les conseils d’utilisation, la FAQ et le parcours de commande.',
                'features' => [
                    'Présentation du baume et de ses quatre ingrédients',
                    'Conseils d’utilisation et recommandations pour cheveux secs',
                    'Panier sauvegardé dans le navigateur et parcours de commande en trois étapes',
                    'Sections histoire, valeurs et FAQ',
                ],
                'category' => 'Site vitrine',
                'status' => 'completed',
                'technologies' => ['HTML', 'CSS', 'JavaScript'],
                'cover_url' => '/projects/natur-hair-product.jpg',
                'screenshots' => [],
                'repo_url' => 'https://github.com/Shinoue-debug/natur-hair-site',
                'demo_url' => 'https://natur-hair-site.vercel.app/',
                'published' => true,
                'sort_order' => 1,
            ],
            [
                'slug' => 'saveur-du-terroir',
                'title' => 'Saveur du Terroir — Épicerie fine',
                'summary' => 'Vitrine e-commerce bilingue dédiée aux produits du terroir, avec catalogue filtrable et panier persistant.',
                'problem' => 'Présenter une sélection de produits locaux dans une expérience de boutique claire et adaptée au mobile.',
                'solution' => 'Un site sans framework qui réunit une vitrine, un catalogue interactif et les principales interactions de boutique côté navigateur.',
                'features' => [
                    'Catalogue de 19 produits répartis en cinq catégories, avec filtres',
                    'Panier latéral sauvegardé dans localStorage',
                    'Interface en français et en anglais',
                    'FAQ accordéon, animations au défilement et mise en page responsive',
                    'Formulaires de contact et newsletter simulés côté front-end',
                ],
                'category' => 'E-commerce',
                'status' => 'completed',
                'technologies' => ['HTML', 'CSS', 'JavaScript'],
                'cover_url' => '/projects/saveur-du-terroir-hero.png',
                'screenshots' => [],
                'repo_url' => 'https://github.com/Shinoue-debug/Saveur-du-Terroir',
                'demo_url' => 'https://shinoue-debug.github.io/Saveur-du-Terroir/',
                'published' => true,
                'sort_order' => 2,
            ],
            [
                'slug' => 'gestion-de-contacts-flask',
                'title' => 'Répertoire téléphonique — gérer ses contacts simplement',
                'summary' => 'Application Flask pensée pour retrouver, classer et gérer ses contacts facilement au quotidien.',
                'problem' => 'Retrouver et mettre à jour rapidement un contact dans un répertoire organisé.',
                'solution' => 'Une application monolithique Flask et SQLite qui regroupe les routes, la logique métier et l’accès aux données.',
                'features' => [
                    'Connexion et déconnexion avec sessions et mots de passe hachés',
                    'Création, consultation, modification et suppression des contacts',
                    'Classement des contacts par tags',
                    'Import et export CSV',
                    'Notification par e-mail lors de l’ajout si SMTP est configuré',
                ],
                'category' => 'Application web',
                'status' => 'completed',
                'technologies' => ['Python', 'Flask', 'SQLite'],
                'cover_url' => '/projects/repertoire-contacts.jpeg',
                'screenshots' => [],
                'repo_url' => 'https://github.com/Shinoue-debug/-repertoire-t-l-phonie-',
                'demo_url' => 'https://shinoue-debug.github.io/-repertoire-t-l-phonie-/',
                'published' => true,
                'sort_order' => 3,
            ],
            [
                'slug' => 'poubelle-intelligente',
                'title' => 'Poubelle intelligente — Prototype IoT',
                'summary' => 'Prototype IoT qui ouvre automatiquement une poubelle grâce à des capteurs.',
                'problem' => null,
                'solution' => null,
                'features' => ['Ouverture automatique via des capteurs', 'Démonstration vidéo dans le portfolio historique'],
                'category' => 'IoT',
                'status' => 'experimental',
                'technologies' => ['HTML', 'CSS', 'JavaScript', 'Capteurs'],
                'cover_url' => '/projects/poubelle-intelligente.jpeg',
                'screenshots' => [],
                'repo_url' => 'https://github.com/Shinoue-debug/Poubelle-Intelligente',
                'demo_url' => 'https://shinoue-debug.github.io/Poubelle-Intelligente/',
                'published' => true,
                'sort_order' => 4,
            ],
            [
                'slug' => 'surveillance-maritime',
                'title' => 'Surveillance maritime — Capteurs météo',
                'summary' => 'Tableau de bord de démonstration pour illustrer le suivi de capteurs météo maritimes.',
                'problem' => null,
                'solution' => 'Une interface de surveillance maritime présentant des mesures simulées, sans connexion à des capteurs réels.',
                'features' => [
                    'Vue synthétique des mesures météo de démonstration',
                    'Schéma illustratif de points de mesure maritimes',
                    'Graphiques et états de capteurs simulés',
                    'Avertissement visible : données fictives, non destinées à la navigation',
                ],
                'category' => 'IoT',
                'status' => 'experimental',
                'technologies' => ['HTML', 'CSS', 'JavaScript', 'Capteurs'],
                'cover_url' => '/projects/surveillance-maritime.jpeg',
                'screenshots' => [],
                'repo_url' => 'https://github.com/Shinoue-debug/Portfolio-Shinoue',
                'demo_url' => '/surveillance-maritime',
                'published' => true,
                'sort_order' => 5,
            ],
            [
                'slug' => 'openssl-cryptographie',
                'title' => 'Projet OpenSSL — Cryptographie',
                'summary' => 'Atelier pédagogique dans le navigateur pour encoder et décoder du texte en Base64, hexadécimal et URL.',
                'problem' => null,
                'solution' => 'Des transformations réversibles réalisées localement pour comprendre la différence entre encodage et chiffrement.',
                'features' => [
                    'Encodage et décodage Base64 compatible UTF-8',
                    'Conversion texte et hexadécimal',
                    'Encodage et décodage de composants URL',
                    'Données traitées dans le navigateur, sans envoi au serveur',
                    'Avertissement pédagogique : ces encodages ne chiffrent pas les données',
                ],
                'category' => 'Cryptographie',
                'status' => 'experimental',
                'technologies' => ['React', 'TypeScript', 'Base64', 'Hexadécimal', 'URL'],
                'cover_url' => '/projects/openssl-cryptographie.jpeg',
                'screenshots' => [],
                'repo_url' => 'https://github.com/Shinoue-debug/Portfolio-Shinoue',
                'demo_url' => '/openssl-cryptographie',
                'published' => true,
                'sort_order' => 6,
            ],
            [
                'slug' => 'sen-star-net',
                'title' => 'Projet Sen StarNet',
                'summary' => 'Projet de réseau intelligent au Sénégal, axé sur la connectivité et la sécurité.',
                'problem' => null,
                'solution' => null,
                'features' => ['Concept de connectivité et de sécurité réseau présenté dans le portfolio historique'],
                'category' => 'Réseaux',
                'status' => 'experimental',
                'technologies' => ['Réseaux', 'Sécurité'],
                'cover_url' => '/projects/sen-star-net.jpeg',
                'screenshots' => [],
                'repo_url' => 'https://github.com/Shinoue-debug/Portfolio-Shinoue',
                'demo_url' => '/sen-star-net',
                'published' => true,
                'sort_order' => 7,
            ],
            [
                'slug' => 'teranga-delices',
                'title' => 'Teranga Délices — Site de restaurant',
                'summary' => 'Site de restaurant mettant en valeur une expérience culinaire authentique.',
                'problem' => null,
                'solution' => null,
                'features' => ['Présentation d’une expérience culinaire', 'Démonstration vidéo dans le portfolio historique'],
                'category' => 'Site vitrine',
                'status' => 'completed',
                'technologies' => ['HTML', 'CSS', 'JavaScript'],
                'cover_url' => '/projects/teranga-delices.jpeg',
                'screenshots' => [],
                'repo_url' => 'https://github.com/Shinoue-debug/Portfolio-Shinoue',
                'demo_url' => $legacyDemoUrl,
                'published' => true,
                'sort_order' => 8,
            ],
            [
                'slug' => 'site-vitrine-entreprise-tech',
                'title' => 'Site vitrine — Entreprise technologique',
                'summary' => 'Vitrine responsive d’Ataaba présentant ses univers matériaux, électroménager et électronique.',
                'problem' => null,
                'solution' => 'Une vitrine illustrée avec catalogue filtrable et guides pratiques, sans prix, stock ni coordonnées inventés.',
                'features' => [
                    'Présentation des univers matériaux, électroménager et électronique',
                    'Catalogue illustré de huit familles, filtrable par univers',
                    'Quatre guides pratiques',
                    'Photographies locales d’illustration',
                    'Tarifs et disponibilités à confirmer',
                ],
                'category' => 'Site vitrine',
                'status' => 'completed',
                'technologies' => ['React', 'TypeScript', 'CSS'],
                'cover_url' => '/projects/ataaba-site-vitrine.svg',
                'screenshots' => [],
                'repo_url' => 'https://github.com/Shinoue-debug/Portfolio-Shinoue',
                'demo_url' => '/ataaba',
                'published' => true,
                'sort_order' => 9,
            ],
            [
                'slug' => 'robot-gaz',
                'title' => 'Robot Gaz — Détection et régulation',
                'summary' => 'Prototype capable de détecter et réguler le gaz à l’aide de capteurs et d’alertes.',
                'problem' => null,
                'solution' => null,
                'features' => ['Détection de gaz par capteurs', 'Régulation et alertes', 'Démonstration vidéo dans le portfolio historique'],
                'category' => 'IoT',
                'status' => 'experimental',
                'technologies' => ['Électronique', 'Python', 'Capteurs'],
                'cover_url' => '/projects/robot-gaz.jpeg',
                'screenshots' => [],
                'repo_url' => 'https://github.com/Shinoue-debug/Portfolio-Shinoue',
                'demo_url' => $legacyDemoUrl,
                'published' => true,
                'sort_order' => 10,
            ],
            [
                'slug' => 'teranga-blog-react',
                'title' => 'Teranga Blog — Mini-blog React (en cours)',
                'summary' => 'Projet React du cours; les pages et fonctionnalités prévues restent à terminer selon le README du dépôt.',
                'problem' => null,
                'solution' => null,
                'features' => [],
                'category' => 'Application web',
                'status' => 'in_progress',
                'technologies' => ['React', 'JavaScript'],
                'cover_url' => '/projects/teranga-blog-cover.svg',
                'screenshots' => [],
                'repo_url' => 'https://github.com/Shinoue-debug/Teranga-Blog',
                'demo_url' => 'https://teranga-blog-dusky.vercel.app/',
                'published' => true,
                'sort_order' => 11,
            ],
            [
                'slug' => 'comptage-personnes',
                'title' => 'Compteur de personnes — Tableau de bord IoT',
                'summary' => 'Prototype de comptage des entrées et sorties avec Arduino UNO, deux capteurs ultrason et une interface Flask.',
                'problem' => 'Suivre l’occupation d’une salle à partir des passages détectés à ses entrées et sorties.',
                'solution' => 'Un sketch Arduino lit deux capteurs HC-SR04 et transmet les événements à une application Flask qui affiche l’effectif et les derniers passages.',
                'features' => [
                    'Détection des entrées et sorties par capteurs HC-SR04',
                    'Comptage et journal des événements dans l’application Flask',
                    'Tableau de bord web pour suivre l’occupation',
                    'Commandes de test des LED, buzzers et servomoteurs',
                    'Aperçu en ligne avec données fictives; les mesures réelles nécessitent l’Arduino connecté au serveur local',
                ],
                'category' => 'IoT',
                'status' => 'experimental',
                'technologies' => ['Python', 'Flask', 'Arduino UNO', 'C++', 'HC-SR04'],
                'cover_url' => '/projects/comptage-personnes.svg',
                'screenshots' => [],
                'repo_url' => 'https://github.com/Shinoue-debug/comptage',
                'demo_url' => 'https://shinoue-debug.github.io/comptage/',
                'published' => true,
                'sort_order' => 12,
            ],
        ];

        foreach ($projects as $project) {
            $record = Project::firstOrCreate(['slug' => $project['slug']], $project);
            if (!$record->wasRecentlyCreated) {
                $updates = [];
                if (
                    in_array($project['slug'], ['natur-hair', 'gestion-de-contacts-flask'], true)
                    && $record->status !== 'completed'
                ) {
                    $updates['status'] = 'completed';
                }
                if ($project['slug'] === 'gestion-de-contacts-flask') {
                    foreach (['title', 'summary', 'problem'] as $field) {
                        if ($record->{$field} !== $project[$field]) {
                            $updates[$field] = $project[$field];
                        }
                    }
                }
                if ($project['slug'] === 'ataaba-site-vitrine') {
                    foreach (['solution', 'features'] as $field) {
                        if ($record->{$field} !== $project[$field]) {
                            $updates[$field] = $project[$field];
                        }
                    }
                }
                if ($project['slug'] === 'surveillance-maritime') {
                    foreach (['summary', 'solution', 'features', 'demo_url'] as $field) {
                        if ($record->{$field} !== $project[$field]) {
                            $updates[$field] = $project[$field];
                        }
                    }
                }
                if ($project['slug'] === 'openssl-cryptographie') {
                    foreach (['summary', 'solution', 'features', 'technologies', 'demo_url'] as $field) {
                        if ($record->{$field} !== $project[$field]) {
                            $updates[$field] = $project[$field];
                        }
                    }
                }
                if ($project['slug'] === 'site-vitrine-entreprise-tech') {
                    foreach (['summary', 'solution', 'features', 'technologies', 'cover_url', 'demo_url'] as $field) {
                        if ($record->{$field} !== $project[$field]) {
                            $updates[$field] = $project[$field];
                        }
                    }
                }
                if ($project['slug'] === 'poubelle-intelligente') {
                    if ($record->repo_url !== $project['repo_url']) {
                        $updates['repo_url'] = $project['repo_url'];
                    }
                    if ($record->demo_url === $legacyDemoUrl) {
                        $updates['demo_url'] = $project['demo_url'];
                    }
                }
                if ($record->cover_url === null && $project['cover_url'] !== null) {
                    $updates['cover_url'] = $project['cover_url'];
                }
                if ($record->demo_url === null && $project['demo_url'] !== null) {
                    $updates['demo_url'] = $project['demo_url'];
                }
                if ($updates !== []) {
                    $record->update($updates);
                }
            }

        }

        Project::where('slug', 'ataaba-site-vitrine')->delete();
        Project::where('slug', 'sen-star-net')->update(['demo_url' => '/sen-star-net']);
    }
}
