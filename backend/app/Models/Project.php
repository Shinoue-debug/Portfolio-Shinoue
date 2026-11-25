<?php

namespace App\Models;

use App\Models\Concerns\HasSlug;
use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    use HasSlug;

    protected $guarded = [];

    protected $casts = [
        'features' => 'array',
        'technologies' => 'array',
        'screenshots' => 'array',
        'published' => 'boolean',
    ];

    protected $attributes = ['features' => '[]', 'technologies' => '[]', 'screenshots' => '[]'];

    public function scopePublished($q)
    {
        return $q->where('published', true);
    }
}
