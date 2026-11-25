<?php

use App\Http\Controllers\Api\Admin;
use App\Http\Controllers\Api\AssistantController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\PublicController;
use Illuminate\Support\Facades\Route;

// ---------- Public ----------
Route::get('profile', [PublicController::class, 'profile']);
Route::get('projects', [PublicController::class, 'projects']);
Route::get('projects/{slug}', [PublicController::class, 'project']);
Route::get('skills', [PublicController::class, 'skills']);
Route::get('experiences', [PublicController::class, 'experiences']);
Route::get('posts', [PublicController::class, 'posts']);
Route::get('posts/{slug}', [PublicController::class, 'post']);
Route::post('messages', [ContactController::class, 'store'])->middleware('throttle:5,1');
Route::post('assistant', [AssistantController::class, 'chat'])->middleware('throttle:20,1');

// ---------- Admin ----------
Route::post('admin/login', [AuthController::class, 'login'])->middleware('throttle:5,1');

Route::middleware('auth:sanctum')->prefix('admin')->group(function () {
    Route::post('logout', [AuthController::class, 'logout']);
    Route::get('me', [AuthController::class, 'me']);
    Route::get('stats', Admin\StatsController::class);

    Route::get('profile', [Admin\ProfileController::class, 'show']);
    Route::put('profile', [Admin\ProfileController::class, 'update']);

    Route::apiResource('projects', Admin\ProjectController::class)->except('show')->parameters(['projects' => 'id']);
    Route::apiResource('skill-categories', Admin\SkillCategoryController::class)->except('show')->parameters(['skill-categories' => 'id']);
    Route::apiResource('skills', Admin\SkillController::class)->except('show')->parameters(['skills' => 'id']);
    Route::apiResource('experiences', Admin\ExperienceController::class)->except('show')->parameters(['experiences' => 'id']);
    Route::apiResource('posts', Admin\PostController::class)->except('show')->parameters(['posts' => 'id']);

    Route::get('messages', [Admin\MessageController::class, 'index']);
    Route::put('messages/{id}', [Admin\MessageController::class, 'update']);
    Route::delete('messages/{id}', [Admin\MessageController::class, 'destroy']);

    Route::get('media', [Admin\MediaController::class, 'index']);
    Route::post('media', [Admin\MediaController::class, 'store']);
    Route::delete('media/{id}', [Admin\MediaController::class, 'destroy']);
});
