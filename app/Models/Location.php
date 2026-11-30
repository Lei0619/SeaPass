<?php

namespace App\Models;

use App\Enums\Locations;
use Illuminate\Database\Eloquent\Model;

class Location extends Model
{
    protected function casts(): array
    {
        return [
            'locations' => Locations::class,
        ];
    }
}
