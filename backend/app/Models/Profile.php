<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Profile extends Model
{
    protected $guarded = [];

    /** Le profil est une ligne unique. */
    public static function current(): self
    {
        return static::first() ?? static::create(['name' => 'Shinoue']);
    }
}
