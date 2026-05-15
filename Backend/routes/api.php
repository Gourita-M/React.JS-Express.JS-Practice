<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserAPIController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

route::get('tasks', [UserAPIController::class, 'index']);

route::post('tasks', [UserAPIController::class, 'store']);

route::delete('tasks/{id}', [UserAPIController::class, 'destroy']);