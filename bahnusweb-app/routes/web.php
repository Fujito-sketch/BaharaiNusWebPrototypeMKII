<?php

use App\Http\Controllers\SellController;
use App\Http\Controllers\BuyController;
use App\Http\Controllers\SearchController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\Admin\AdminController;
use App\Http\Controllers\LoginController;
use App\Http\Controllers\AboutController;
use App\Http\Controllers\SupportController;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');
Route::get('about', [AboutController::class, 'index'])->name('about');
Route::get('about/{id}', [AboutController::class, 'show'])->name('about.show');
Route::middleware(['auth'])->group(function () {
       Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');
        Route::get('search', [SearchController::class, 'index'])->name('search');

       Route::get('create-listing', function () {
        abort_unless(auth()->user()?->role === 'nelayan', 403, 'Halaman ini khusus untuk Nelayan.');

        return Inertia::render('seller/create_listing');
    })->name('new_listing');

    Route::get('listings', [BuyController::class, 'index'])->name('listings');
    Route::get('listings/{id}', [BuyController::class, 'showListing'])->name('buyer.listing.show');
    Route::post('listings/{buyer_id}/{listing_id}/{seller_id}/buy', [BuyController::class, 'buyListing'])->name('buyer.listing.buy');

    Route::get('mylist', [SellController::class, 'showMyList'])->name('my_listings');
    Route::get('mylist/{id}', [SellController::class, 'editListing'])->name('edit_listing');
    Route::post('update_listing/{id}', [SellController::class, 'updateListing'])->name('update_listing');

    Route::post('approve/{id}/{sell_id}', [SellController::class, 'approve'])->name('approve');

    Route::get('profile', function () {
        return Inertia::render('profile');
    })->name('profile');

       Route::get('createlisting', function () {
        abort_unless(auth()->user()?->role === 'nelayan', 403, 'Halaman ini khusus untuk Nelayan.');

        return Inertia::render('seller/create_listing');
    })->name('createlist');

    Route::get('complaint', function () {
        abort_unless(auth()->user()?->role === 'nelayan', 403, 'Halaman ini khusus untuk Nelayan.');

        return Inertia::render('seller/complaintform');
    })->name('complaint');

        Route::post('complaint', [SellController::class, 'submitComplaint'])->name('complaint.store');
    Route::get('bantuan', [SupportController::class, 'index'])->name('support');
    Route::post('bantuan/trainings/{id}/book', [SupportController::class, 'bookTraining'])->name('support.book');
    Route::post('createlist', [SellController::class, 'createListing'])->name('newlist');

    Route::post('submit_complaint/{id}', [SellController::class, 'submitComplaint'])->name('submit_complaint');
});

Route::prefix('admin')->name('admin.')->group(function () {
    Route::get('/', [AdminController::class, 'index'])->name('dashboard');
    Route::post('/login', [AdminController::class, 'login'])->name('login');
    Route::post('/logout', [AdminController::class, 'logout'])->name('logout');
    Route::post('/{model}', [AdminController::class, 'store'])->name('store');
    Route::put('/{model}/{id}', [AdminController::class, 'update'])->name('update');
    Route::delete('/{model}/{id}', [AdminController::class, 'destroy'])->name('destroy');
});
require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
