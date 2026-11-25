<?php

namespace App\Models;

use App\Models\Concerns\HasSlug;
use Illuminate\Database\Eloquent\Model;

class Post extends Model
{
    use HasSlug;

    protected $guarded = [];

    protected $casts = ['tags' => 'array', 'published_at' => 'datetime'];

    protected $attributes = ['tags' => '[]'];

    protected static function booted(): void
    {
        static::saving(function (Post $post) {
            if ($post->status === 'published' && ! $post->published_at) {
                $post->published_at = now();
            }
        });
    }

    /** Publié ET date atteinte : permet la publication programmée. */
    public function scopeLive($q)
    {
        return $q->where('status', 'published')->where('published_at', '<=', now());
    }
}
