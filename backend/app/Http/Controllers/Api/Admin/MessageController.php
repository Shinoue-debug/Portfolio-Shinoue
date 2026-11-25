<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Message;
use Illuminate\Http\Request;

class MessageController extends Controller
{
    public function index()
    {
        return response()->json(['data' => Message::orderByDesc('id')->get()]);
    }

    public function update(Request $request, int $id)
    {
        $data = $request->validate(['read' => 'required|boolean']);
        $message = Message::findOrFail($id);
        $message->update(['read_at' => $data['read'] ? now() : null]);

        return response()->json(['data' => $message->fresh()]);
    }

    public function destroy(int $id)
    {
        Message::findOrFail($id)->delete();

        return response()->noContent();
    }
}
