<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\Skill;

class SkillController extends CrudController
{
    protected string $model = Skill::class;

    protected function query()
    {
        return Skill::with('category')->orderBy('skill_category_id')->orderBy('sort_order')->orderBy('id');
    }

    protected function rules(?int $id = null): array
    {
        return [
            'name' => 'required|string|max:80',
            'skill_category_id' => 'required|exists:skill_categories,id',
            'sort_order' => 'integer|min:0',
        ];
    }
}
