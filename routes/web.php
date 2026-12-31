<?php

use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
Route::get('dashboard', [\App\Http\Controllers\DashboardController::class, 'index'])->name('dashboard');
});

require __DIR__.'/settings.php';
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('rooms', [\App\Http\Controllers\RoomController::class, 'index']);
    Route::post('rooms', [\App\Http\Controllers\RoomController::class, 'store'])->middleware('admin');
    Route::delete('rooms/{room}', [\App\Http\Controllers\RoomController::class, 'destroy'])->middleware('admin');
});
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('reservations', [\App\Http\Controllers\ReservationController::class, 'index']);
    Route::post('reservations', [\App\Http\Controllers\ReservationController::class, 'store']);
    Route::patch('reservations/{reservation}/cancel', [\App\Http\Controllers\ReservationController::class, 'cancel']);
});