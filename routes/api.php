<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ProjectController;
use App\Http\Controllers\Api\StateHistoryController;
use Illuminate\Support\Facades\Route;

// ── Health ────────────────────────────────────────────────────────────────────
Route::get('/status', fn () => response()->json([
    'status'      => 'ok',
    'app'         => 'FlowCut',
    'timestamp'   => now()->toISOString(),
    'environment' => config('app.env'),
]));

// ── Auth ──────────────────────────────────────────────────────────────────────
Route::post('/auth/register', [AuthController::class, 'register']);
Route::post('/auth/login',    [AuthController::class, 'login']);

Route::middleware('auth:api')->group(function () {
    Route::post('/auth/logout',  [AuthController::class, 'logout']);
    Route::post('/auth/refresh', [AuthController::class, 'refresh']);
    Route::get('/auth/me',       [AuthController::class, 'me']);
});

// ── Projects (protected) ──────────────────────────────────────────────────────
Route::middleware('auth:api')->prefix('v1')->group(function () {
    // List & create
    Route::get('/projects',  [ProjectController::class, 'index']);
    Route::post('/projects', [ProjectController::class, 'store']);

    // Single project detail
    Route::get('/projects/{project}', [ProjectController::class, 'show']);

    // Shift operations
    Route::post('/projects/{project}/claim',        [ProjectController::class, 'claim']);
    Route::post('/projects/{project}/shift-submit', [ProjectController::class, 'shiftSubmit']);

    // State history / handover log
    Route::get('/projects/{project}/histories', [StateHistoryController::class, 'index']);
});
