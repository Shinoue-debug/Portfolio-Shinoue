<?php

namespace Database\Seeders;

use App\Models\Post;
use Illuminate\Database\Seeder;

class BlogSeeder extends Seeder
{
    public function run(): void
    {
        $posts = [
            [
                'slug' => 'concevoir-une-boutique-en-ligne-claire',
                'title' => 'Concevoir une boutique en ligne claire et utile',
                'excerpt' => 'Retour sur la conception de Saveur du Terroir : organiser un catalogue, simplifier le parcours et rester transparent sur les limites d’une démonstration front-end.',
                'content' => <<<'MARKDOWN'
## Partir du besoin

Une boutique en ligne doit aider les visiteurs à trouver un produit, comprendre ce qu’ils achètent et avancer sans hésitation. Pour **Saveur du Terroir**, l’objectif était de présenter des produits locaux dans une expérience simple, bilingue et adaptée au mobile.

## Organiser le catalogue

Le projet rassemble 19 produits répartis en cinq catégories. Les filtres facilitent la découverte, tandis que le panier latéral permet de revoir sa sélection. Le panier est conservé dans le navigateur avec `localStorage`, ce qui rend la démonstration plus pratique d’une visite à l’autre.

L’interface propose aussi le français et l’anglais. Ce choix demande de penser les libellés, les boutons et les espaces de mise en page pour que les deux langues restent lisibles.

## Être claire sur ce qui est livré

Le projet est une vitrine front-end : les formulaires de contact et d’inscription à la newsletter sont simulés, et le panier ne traite pas de paiement réel. Le préciser fait partie d’une présentation professionnelle : une interface de démonstration ne doit pas laisser croire qu’une commande a été transmise.

## Ce que je retiens

- Une navigation claire compte autant que le nombre de fonctionnalités.
- Les filtres et un panier persistant rendent le catalogue plus facile à parcourir.
- Le responsive et le bilinguisme doivent être prévus dès la conception.
- Une démonstration doit expliquer honnêtement ses limites.

Ce projet m’a permis de travailler la structure d’une page e-commerce, les interactions côté navigateur et la cohérence du parcours utilisateur.
MARKDOWN,
                'category' => 'Développement web',
                'tags' => ['HTML', 'CSS', 'JavaScript', 'E-commerce', 'UX'],
                'cover_url' => '/projects/saveur-du-terroir-hero.png',
                'status' => 'published',
                'published_at' => now()->subDays(3),
            ],
            [
                'slug' => 'flask-sqlite-gestion-contacts',
                'title' => 'Flask et SQLite : structurer une application de gestion de contacts',
                'excerpt' => 'Comment un projet Flask peut réunir authentification, opérations CRUD, tags et échanges CSV dans une application cohérente.',
                'content' => <<<'MARKDOWN'
## Une application construite autour d’un usage

Le projet **Gestion de Contacts** répond à un besoin concret : retrouver, classer et mettre à jour des informations sans disperser les données. Il s’appuie sur Flask et SQLite dans une application monolithique, adaptée à un projet d’apprentissage et à une première mise en œuvre complète.

## Du formulaire à la donnée

L’application couvre les opérations essentielles : créer un contact, le consulter, le modifier et le supprimer. Les tags apportent un classement simple, tandis que l’import et l’export CSV facilitent la reprise ou la sauvegarde des informations.

Ce parcours rappelle plusieurs points importants : vérifier les champs reçus, afficher des retours compréhensibles et s’assurer qu’une personne ne peut modifier que les données auxquelles elle a accès.

## L’authentification n’est pas un détail

Le projet comprend une connexion par session et des mots de passe hachés. Une bonne pratique consiste à ne jamais enregistrer un mot de passe en clair. Il faut également protéger les pages privées, terminer proprement la session à la déconnexion et garder les paramètres sensibles hors du code source.

## Avancer par étapes

Pour un outil de ce type, une progression utile consiste à commencer par le modèle de données, ajouter les opérations CRUD, puis intégrer le classement et les échanges CSV. Chaque étape peut ensuite être vérifiée séparément avant d’élargir l’application.

Ce projet m’a fait pratiquer les bases du développement backend avec Flask, tout en reliant les routes, les formulaires et le stockage SQLite à un même besoin utilisateur.
MARKDOWN,
                'category' => 'Développement backend',
                'tags' => ['Python', 'Flask', 'SQLite', 'CRUD'],
                'cover_url' => '/projects/repertoire-contacts.jpeg',
                'status' => 'published',
                'published_at' => now()->subDays(10),
            ],
            [
                'slug' => 'integrer-cybersecurite-des-la-conception',
                'title' => 'Intégrer la cybersécurité dès la conception',
                'excerpt' => 'Quelques réflexes concrets pour traiter la sécurité comme une partie du développement, et non comme une étape ajoutée à la fin.',
                'content' => <<<'MARKDOWN'
## La sécurité commence avec les choix de conception

La cybersécurité ne se limite pas à un outil ou à une vérification finale. Elle se construit au fil du projet : quelles données sont nécessaires, qui peut y accéder, comment les entrées sont validées et où sont conservés les secrets ?

## Des habitudes simples qui comptent

- **Limiter les données collectées** au strict nécessaire.
- **Valider les entrées côté serveur**, même si le navigateur effectue déjà une première vérification.
- **Hacher les mots de passe** avec un mécanisme adapté plutôt que de les stocker en clair.
- **Protéger les sessions et les actions sensibles** contre les requêtes non autorisées.
- **Garder les clés et mots de passe dans la configuration privée**, jamais dans le dépôt public.
- **Prévoir les mises à jour et les sauvegardes** dans la maintenance du projet.

Ces pratiques ne remplacent ni les tests ni une revue de sécurité. Elles réduisent cependant les erreurs évitables et rendent les responsabilités plus visibles pendant le développement.

## Apprendre en construisant

Sur des projets web comme Flask et Laravel, chaque formulaire, route et accès à la base est une occasion de se poser les bonnes questions. La validation, les permissions et la gestion des sessions doivent être cohérentes entre l’interface et le serveur.

Je continue à approfondir ces sujets en les reliant à des réalisations concrètes. L’objectif est de développer des applications utiles tout en prenant au sérieux la confidentialité et la fiabilité des données.
MARKDOWN,
                'category' => 'Cybersécurité',
                'tags' => ['Sécurité web', 'Bonnes pratiques', 'Apprentissage'],
                'cover_url' => '/projects/openssl-cryptographie.jpeg',
                'status' => 'published',
                'published_at' => now()->subDays(17),
            ],
        ];

        foreach ($posts as $post) {
            Post::firstOrCreate(['slug' => $post['slug']], $post);
        }
    }
}
