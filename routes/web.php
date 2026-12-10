<?php

use App\Http\Controllers\KateringController;
use App\Http\Controllers\MenuController;
use App\Http\Controllers\OrderController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth'])->group(function () {
    Route::get('/dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    // Portal Customer: pencarian & detail katering
    Route::get('/katering', [KateringController::class, 'index'])->name('katering.index');
    Route::get('/katering/{katering}', [KateringController::class, 'show'])->name('katering.show');
    Route::get('/menu', [MenuController::class, 'index'])->name('menu.index');

    // Portal Merchant: kelola profil katering
    Route::get('/merchant/profil', [KateringController::class, 'edit'])->name('merchant.profil.edit');
    Route::post('/merchant/profil', [KateringController::class, 'update'])->name('merchant.profil.update');

    // Portal Merchant: CRUD Menu
    Route::resource('/merchant/menus', MenuController::class);

    // Order & Invoice (Merchant & Customer)
    Route::get('/orders', [OrderController::class, 'index'])->name('orders.index');
    Route::post('/orders', [OrderController::class, 'store'])->name('orders.store');
    Route::get('/orders/{order}', [OrderController::class, 'show'])->name('orders.show');
    Route::patch('/orders/{order}', [OrderController::class, 'update'])->name('orders.update');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
