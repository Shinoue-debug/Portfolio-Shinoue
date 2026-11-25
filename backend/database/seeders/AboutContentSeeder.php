<?php

namespace Database\Seeders;

use App\Models\Experience;
use App\Models\Profile;
use App\Models\Skill;
use App\Models\SkillCategory;
use Illuminate\Database\Seeder;

class AboutContentSeeder extends Seeder
{
    public function run(): void
    {
        $profile = Profile::firstOrCreate([], ['name' => 'Shinoue-debug']);
        $profileDefaults = [
            'bio' => "Je suis Shinoue-debug, développeuse Full-Stack Junior et étudiante en Génie Logiciel et Administration des Réseaux.\n\nAnimée par un réel intérêt pour l'ingénierie logicielle et le développement d'applications, je conçois des solutions numériques en accordant une importance particulière à leur architecture, leur performance et leur fiabilité.\n\nJ'interviens sur différentes couches du développement, du Front-End au Back-End, en mobilisant des technologies telles que **PHP, Laravel, JavaScript, React, Java et Python**, ainsi que les systèmes de gestion de bases de données.\n\nMes réalisations académiques et personnelles me permettent de consolider mon expertise technique, de renforcer ma rigueur dans la résolution de problèmes et de développer une approche structurée de la conception logicielle.",
            'photo_url' => '/images/profil.jpeg',
        ];

        foreach ($profileDefaults as $field => $value) {
            if (blank($profile->{$field})) {
                $profile->{$field} = $value;
            }
        }
        $profile->save();

        $categories = [
            ['name' => 'Développement web', 'skills' => ['HTML', 'CSS', 'JavaScript', 'PHP', 'Laravel', 'React']],
            ['name' => 'Programmation', 'skills' => ['Python', 'C/C++', 'Java']],
            ['name' => 'Bases de données', 'skills' => ['SQL']],
        ];

        foreach ($categories as $categoryOrder => $categoryData) {
            $category = SkillCategory::firstOrCreate(
                ['name' => $categoryData['name']],
                ['sort_order' => $categoryOrder + 1],
            );

            foreach ($categoryData['skills'] as $skillOrder => $name) {
                Skill::firstOrCreate(
                    ['skill_category_id' => $category->id, 'name' => $name],
                    ['sort_order' => $skillOrder + 1],
                );
            }
        }

        $experiences = [
            [
                'type' => 'work',
                'title' => 'Stage à la DSI',
                'organization' => 'CSE',
                'period' => '2026 - Présent',
                'description' => null,
            ],
            [
                'type' => 'work',
                'title' => 'Stage en entreprise',
                'organization' => 'Ataaba',
                'period' => '2025',
                'description' => 'Expérience en entreprise chez Ataaba.',
            ],
            [
                'type' => 'education',
                'title' => 'Étudiante en développement',
                'organization' => null,
                'period' => '2024 - Présent',
                'description' => 'Apprentissage des langages web et de la cybersécurité.',
            ],
            [
                'type' => 'personal',
                'title' => 'Projets personnels',
                'organization' => null,
                'period' => '2023 - Présent',
                'description' => 'Réalisation de projets IoT et web.',
            ],
        ];

        Experience::where('type', 'work')
            ->where('title', 'Stage en développement et cybersécurité')
            ->update([
                'title' => 'Stage à la DSI',
                'organization' => 'CSE',
                'description' => null,
            ]);

        foreach ($experiences as $sortOrder => $experience) {
            Experience::firstOrCreate(
                ['type' => $experience['type'], 'title' => $experience['title']],
                [...$experience, 'sort_order' => $sortOrder + 1],
            );
        }
    }
}
