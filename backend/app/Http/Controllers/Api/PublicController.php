<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Experience;
use App\Models\Post;
use App\Models\Profile;
use App\Models\Project;
use App\Models\SkillCategory;

class PublicController extends Controller
{
    public function profile()
    {
        return response()->json(['data' => Profile::current()->only([
            'name', 'title', 'tagline', 'bio', 'goals', 'photo_url', 'email', 'whatsapp', 'github_url', 'linkedin_url',
        ])]);
    }

    public function projects()
    {
        return response()->json(['data' => Project::published()->orderBy('sort_order')->orderByDesc('id')->get()]);
    }

    public function project(string $slug)
    {
        return response()->json(['data' => Project::published()->where('slug', $slug)->firstOrFail()]);
    }

    public function skills()
    {
        return response()->json(['data' => SkillCategory::with('skills')->orderBy('sort_order')->orderBy('id')->get()]);
    }

    public function experiences()
    {
        return response()->json(['data' => Experience::orderBy('sort_order')->orderByDesc('id')->get()]);
    }

    public function posts()
    {
        $posts = Post::live()->orderByDesc('published_at')
            ->get(['id', 'slug', 'title', 'excerpt', 'category', 'tags', 'cover_url', 'published_at']);

        return response()->json(['data' => $posts]);
    }

    public function post(string $slug)
    {
        return response()->json(['data' => Post::live()->where('slug', $slug)->firstOrFail()]);
    }
}
