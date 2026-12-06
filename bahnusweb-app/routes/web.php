<?php

use App\Http\Controllers\SellController;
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

    Route::get('listings', function () {
        return Inertia::render('listings');
    })->name('listings');

    Route::get('mylist', function () {
        return Inertia::render('seller/my_listings');
    })->name('my_listings');

    Route::get('profile', function () {
        return Inertia::render('profile');
    })->name('profile');

    Route::get('createlisting', function () {
        return Inertia::render('seller/create_listing');
    })->name('createlist');

    Route::get('complaint', function () {
        return Inertia::render('seller/complaintform');
    })->name('complaint');

    Route::post('createlist', [SellController::class, 'createListing'])->name('newlist');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
