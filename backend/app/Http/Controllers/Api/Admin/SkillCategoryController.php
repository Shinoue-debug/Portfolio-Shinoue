<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\SkillCategory;

class SkillCategoryController extends CrudController
{
    protected string $model = SkillCategory::class;

    protected function query()
    {
        return SkillCategory::query()->orderBy('sort_order')->orderBy('id');
    }

    protected function rules(?int $id = null): array
    {
        return ['name' => 'required|string|max:80', 'sort_order' => 'integer|min:0'];
    }
}
