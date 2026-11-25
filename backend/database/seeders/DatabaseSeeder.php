<?php

namespace Database\Seeders;

use App\Models\Profile;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        Profile::firstOrCreate([], [
            'name' => 'Shinoue',
            'title' => 'Full-Stack Developer | Software Engineering Student',
        ]);

        $this->call(ProjectSeeder::class);
        $this->call(AboutContentSeeder::class);
        $this->call(BlogSeeder::class);
    }
}
