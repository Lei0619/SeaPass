<?php

namespace App\Enums;

enum TransportRoutesStatus: string
{
    case StartingPoint = 'starting_point';
    case Stop = 'stop';
    case Destination = 'destination';
}
