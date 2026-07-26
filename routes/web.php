<?php

use Illuminate\Support\Facades\Route;

// Health check
Route::get('/health', fn () => response()->json([
    'status'    => 'ok',
    'app'       => 'FlowCut',
    'timestamp' => now()->toISOString(),
]));

// SPA catch-all — serve the React app for every route
Route::get('/{any?}', fn () => view('app'))
    ->where('any', '.*');
