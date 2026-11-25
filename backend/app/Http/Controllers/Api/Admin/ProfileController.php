<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Profile;
use Illuminate\Http\Request;

class ProfileController extends Controller
{
    public function show()
    {
        return response()->json(['data' => Profile::current()]);
    }

    public function update(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:100',
            'title' => 'nullable|string|max:200',
            'tagline' => 'nullable|string|max:200',
            'bio' => 'nullable|string|max:5000',
            'goals' => 'nullable|string|max:5000',
            'photo_url' => 'nullable|string|max:500',
            'email' => 'nullable|email|max:150',
            'whatsapp' => ['nullable', 'regex:/^[+0-9 ()-]{6,30}$/'],
            'github_url' => 'nullable|url:http,https|max:500',
            'linkedin_url' => 'nullable|url:http,https|max:500',
        ]);

        $profile = Profile::current();
        $profile->update($data);

        return response()->json(['data' => $profile->fresh()]);
    }
}
