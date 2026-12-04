<?php

namespace App\Models;

use App\Enums\TripStates;
use Illuminate\Database\Eloquent\Model;

class TripState extends Model
{
    protected function casts(): array
    {
        return [
            'trip_states' => TripStates::class,
        ];
    }
}
