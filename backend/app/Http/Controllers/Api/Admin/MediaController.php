<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Media;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class MediaController extends Controller
{
    public function index()
    {
        return response()->json(['data' => Media::orderByDesc('id')->get()]);
    }

    public function store(Request $request)
    {
        // Validation du contenu réel du fichier (pas seulement l'extension). SVG volontairement exclu (risque XSS).
        $request->validate(['file' => 'required|file|mimes:jpg,jpeg,png,webp,gif|max:4096']);

        $file = $request->file('file');
        $path = $file->store('media', 'public'); // nom aléatoire généré par Laravel

        $media = Media::create([
            'path' => $path,
            'original_name' => Str::limit($file->getClientOriginalName(), 200, ''),
            'mime' => $file->getMimeType(),
            'size' => $file->getSize(),
        ]);

        return response()->json(['data' => $media], 201);
    }

    public function destroy(int $id)
    {
        $media = Media::findOrFail($id);
        Storage::disk('public')->delete($media->path);
        $media->delete();

        return response()->noContent();
    }
}
