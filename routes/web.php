<?php

use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('rooms', [\App\Http\Controllers\RoomController::class, 'index']);
    Route::post('rooms', [\App\Http\Controllers\RoomController::class, 'store'])->middleware('admin');
    Route::delete('rooms/{room}', [\App\Http\Controllers\RoomController::class, 'destroy'])->middleware('admin');
});