<?php

namespace App\Enums;

enum Locations: string
{
    case StartingArea = 'starting_area';
    case StartingLocation = 'starting_location';
    case DestinationArea = 'destination_area';
    case DestinationLocation = 'destination_location';
}
