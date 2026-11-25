<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

abstract class CrudController extends Controller
{
    /** @var class-string<\Illuminate\Database\Eloquent\Model> */
    protected string $model;

    abstract protected function rules(?int $id = null): array;

    protected function query()
    {
        return ($this->model)::query()->orderByDesc('id');
    }

    public function index()
    {
        return response()->json(['data' => $this->query()->get()]);
    }

    public function store(Request $request)
    {
        $item = ($this->model)::create($request->validate($this->rules()));

        return response()->json(['data' => $item->fresh()], 201);
    }

    public function update(Request $request, int $id)
    {
        $item = ($this->model)::findOrFail($id);
        $item->update($request->validate($this->rules($id)));

        return response()->json(['data' => $item->fresh()]);
    }

    public function destroy(int $id)
    {
        ($this->model)::findOrFail($id)->delete();

        return response()->noContent();
    }
}
