<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('profiles', function (Blueprint $t) {
            $t->id();
            $t->string('name');
            $t->string('title')->nullable();
            $t->string('tagline')->nullable();
            $t->text('bio')->nullable();
            $t->text('goals')->nullable();
            $t->string('photo_url', 500)->nullable();
            $t->string('email')->nullable();
            $t->string('whatsapp', 40)->nullable();
            $t->string('github_url', 500)->nullable();
            $t->string('linkedin_url', 500)->nullable();
            $t->timestamps();
        });

        Schema::create('projects', function (Blueprint $t) {
            $t->id();
            $t->string('slug')->unique();
            $t->string('title');
            $t->text('summary');
            $t->text('problem')->nullable();
            $t->text('solution')->nullable();
            $t->json('features')->nullable();
            $t->string('category');
            $t->string('status')->default('in_progress'); // completed | in_progress | experimental
            $t->json('technologies')->nullable();
            $t->string('cover_url', 500)->nullable();
            $t->json('screenshots')->nullable();
            $t->string('repo_url', 500)->nullable();
            $t->string('demo_url', 500)->nullable();
            $t->boolean('published')->default(false);
            $t->unsignedInteger('sort_order')->default(0);
            $t->timestamps();
        });

        Schema::create('skill_categories', function (Blueprint $t) {
            $t->id();
            $t->string('name');
            $t->unsignedInteger('sort_order')->default(0);
            $t->timestamps();
        });

        Schema::create('skills', function (Blueprint $t) {
            $t->id();
            $t->foreignId('skill_category_id')->constrained()->cascadeOnDelete();
            $t->string('name');
            $t->unsignedInteger('sort_order')->default(0);
            $t->timestamps();
        });

        Schema::create('experiences', function (Blueprint $t) {
            $t->id();
            $t->string('type')->default('education'); // education | work | personal
            $t->string('title');
            $t->string('organization')->nullable();
            $t->string('period')->nullable();
            $t->text('description')->nullable();
            $t->unsignedInteger('sort_order')->default(0);
            $t->timestamps();
        });

        Schema::create('posts', function (Blueprint $t) {
            $t->id();
            $t->string('slug')->unique();
            $t->string('title');
            $t->text('excerpt')->nullable();
            $t->longText('content')->nullable();
            $t->string('category')->nullable();
            $t->json('tags')->nullable();
            $t->string('cover_url', 500)->nullable();
            $t->string('status')->default('draft'); // draft | published
            $t->timestamp('published_at')->nullable();
            $t->timestamps();
        });

        Schema::create('messages', function (Blueprint $t) {
            $t->id();
            $t->string('name');
            $t->string('email');
            $t->string('subject')->nullable();
            $t->text('body');
            $t->timestamp('read_at')->nullable();
            $t->timestamps();
        });

        Schema::create('media', function (Blueprint $t) {
            $t->id();
            $t->string('path');
            $t->string('original_name');
            $t->string('mime', 100);
            $t->unsignedInteger('size');
            $t->timestamps();
        });
    }

    public function down(): void
    {
        foreach (['media', 'messages', 'posts', 'experiences', 'skills', 'skill_categories', 'projects', 'profiles'] as $table) {
            Schema::dropIfExists($table);
        }
    }
};
