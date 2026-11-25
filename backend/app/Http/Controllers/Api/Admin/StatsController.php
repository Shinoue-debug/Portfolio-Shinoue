<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Message;
use App\Models\Post;
use App\Models\Project;
use App\Models\Skill;

class StatsController extends Controller
{
    public function __invoke()
    {
        $since = now()->startOfMonth()->subMonths(5);
        $counts = Message::where('created_at', '>=', $since)->get(['created_at'])
            ->groupBy(fn ($m) => $m->created_at->format('Y-m'))->map->count();

        $months = collect(range(0, 5))->map(function ($i) use ($since, $counts) {
            $key = $since->copy()->addMonths($i)->format('Y-m');

            return ['month' => $key, 'count' => (int) ($counts[$key] ?? 0)];
        })->all();

        $recent = collect()
            ->merge(Project::latest()->limit(5)->get()->map(fn ($p) => ['type' => 'project', 'title' => $p->title, 'at' => $p->updated_at]))
            ->merge(Post::latest()->limit(5)->get()->map(fn ($p) => ['type' => 'post', 'title' => $p->title, 'at' => $p->updated_at]))
            ->merge(Message::latest()->limit(5)->get()->map(fn ($m) => ['type' => 'message', 'title' => 'De '.$m->name, 'at' => $m->created_at]))
            ->sortByDesc('at')->take(8)->values()->all();

        return response()->json(['data' => [
            'projects' => Project::count(),
            'posts' => Post::count(),
            'skills' => Skill::count(),
            'messages' => Message::count(),
            'unread_messages' => Message::whereNull('read_at')->count(),
            'messages_by_month' => $months,
            'recent' => $recent,
        ]]);
    }
}
