<?php

namespace App\Models;

use App\Enums\TransportRoutesStatus;
use Illuminate\Database\Eloquent\Model;

class TransportRouteStatus extends Model
{
    protected function casts(): array
    {
        return [
            'transport_route_status' => TransportRoutesStatus::class,
        ];
    }
}
