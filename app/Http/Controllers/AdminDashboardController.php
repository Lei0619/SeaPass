<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class AdminDashboardController extends Controller
{
    public function adminDashboard(Request $request): mixed
    {
        $user = $request->user();

        return Inertia::render('dashboard', [
            'name' => $user->admin?->full_name ?: $user->name,
            'admin' => $user->admin,
        ]);
    }
}
