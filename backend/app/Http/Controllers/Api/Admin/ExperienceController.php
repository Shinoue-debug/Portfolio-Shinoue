<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\Experience;

class ExperienceController extends CrudController
{
    protected string $model = Experience::class;

    protected function query()
    {
        return Experience::query()->orderBy('sort_order')->orderByDesc('id');
    }

    protected function rules(?int $id = null): array
    {
        return [
            'type' => 'required|in:education,work,personal',
            'title' => 'required|string|max:150',
            'organization' => 'nullable|string|max:150',
            'period' => 'nullable|string|max:60',
            'description' => 'nullable|string|max:3000',
            'sort_order' => 'integer|min:0',
        ];
    }
}
