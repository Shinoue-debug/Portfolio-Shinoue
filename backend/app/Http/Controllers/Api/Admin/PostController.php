<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\Post;
use Illuminate\Validation\Rule;

class PostController extends CrudController
{
    protected string $model = Post::class;

    protected function rules(?int $id = null): array
    {
        return [
            'title' => 'required|string|max:200',
            'slug' => ['nullable', 'string', 'max:220', 'regex:/^[a-z0-9]+(?:-[a-z0-9]+)*$/', Rule::unique('posts', 'slug')->ignore($id)],
            'excerpt' => 'nullable|string|max:500',
            'content' => 'nullable|string|max:100000',
            'category' => 'nullable|string|max:80',
            'tags' => 'nullable|array',
            'tags.*' => 'string|max:40',
            'cover_url' => 'nullable|string|max:500',
            'status' => 'required|in:draft,published',
            'published_at' => 'nullable|date',
        ];
    }
}
