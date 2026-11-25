<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\Project;
use Illuminate\Validation\Rule;

class ProjectController extends CrudController
{
    protected string $model = Project::class;

    protected function query()
    {
        return Project::query()->orderBy('sort_order')->orderByDesc('id');
    }

    protected function rules(?int $id = null): array
    {
        return [
            'title' => 'required|string|max:150',
            'slug' => ['nullable', 'string', 'max:160', 'regex:/^[a-z0-9]+(?:-[a-z0-9]+)*$/', Rule::unique('projects', 'slug')->ignore($id)],
            'summary' => 'required|string|max:1000',
            'problem' => 'nullable|string|max:5000',
            'solution' => 'nullable|string|max:5000',
            'features' => 'nullable|array',
            'features.*' => 'string|max:300',
            'category' => 'required|string|max:80',
            'status' => 'required|in:completed,in_progress,experimental',
            'technologies' => 'nullable|array',
            'technologies.*' => 'string|max:50',
            'cover_url' => 'nullable|string|max:500',
            'screenshots' => 'nullable|array',
            'screenshots.*' => 'string|max:500',
            'repo_url' => 'nullable|url:http,https|max:500',
            'demo_url' => 'nullable|url:http,https|max:500',
            'published' => 'boolean',
            'sort_order' => 'integer|min:0',
        ];
    }
}
