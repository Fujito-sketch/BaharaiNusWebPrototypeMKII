<?php

use App\Http\Controllers\LoginController;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    Route::get('create-listing', function () {
        return Inertia::render('seller/create_listing');
    })->name('new_listing');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
