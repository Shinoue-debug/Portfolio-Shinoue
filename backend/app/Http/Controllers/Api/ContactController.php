<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Message;
use Illuminate\Http\Request;

class ContactController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:100',
            'email' => 'required|email|max:150',
            'subject' => 'nullable|string|max:150',
            'body' => 'required|string|min:10|max:5000',
            'website' => 'nullable|string', // champ piège (honeypot) pour les robots
        ]);

        if (! empty($data['website'])) {
            return response()->json(['data' => ['ok' => true]], 201); // faux succès : le robot ne saura pas
        }

        Message::create(collect($data)->except('website')->all());

        return response()->json(['data' => ['ok' => true]], 201);
    }
}
