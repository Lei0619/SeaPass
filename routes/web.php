<?php

use App\Http\Controllers\BoardInfo;
use App\Http\Controllers\PassengerFormController;
use App\Http\Controllers\VoyageController;
use App\Http\Controllers\AdminDashboardController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', [AdminDashboardController::class, 'adminDashboard'])->name('dashboard');
});

// Public passenger registration.
Route::get('/passenger-form', [PassengerFormController::class, 'create'])->name('passenger.form');
Route::post('/passenger-form', [PassengerFormController::class, 'store'])->name('passenger.store');
// Board info route.
Route::get('/board-info', [BoardInfo::class, 'index'])->name('board.info');
Route::get('/voyages/{voyageId}', [VoyageController::class, 'show'])
    ->middleware(['auth', 'verified'])
    ->name('voyages.show');

require __DIR__.'/settings.php';
