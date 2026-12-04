<?php

namespace App\Http\Controllers;

use App\Http\Requests\StorePassengerFormInputRequest;
use App\Models\Passengers;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PassengerFormController extends Controller
{
    public function create(Request $request): Response
    {
        return Inertia::render('Form/publicpassengerform', [
            'status' => $request->session()->get('status'),
        ]);
    }

    public function store(
        StorePassengerFormInputRequest $request,
    ): RedirectResponse
    {
        $validatedData = $request->validated();

        Passengers::create([
            'full_name' => $validatedData['full_name'],
            'age' => $validatedData['age'],
            'address' => $validatedData['address'],
            'contact_number' => $validatedData['contact_number'],
            'emergency_contact' => $validatedData['emergency_contact'],
        ]);

        return to_route('passenger.form')->with(
            'status',
            'Passenger information submitted successfully.',
        );
    }
}
