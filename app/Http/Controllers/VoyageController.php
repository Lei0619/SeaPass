<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

class VoyageController extends Controller
{
    private const DEMO_VOYAGE_IDS = [
        'VYG-2026-014',
        'VYG-2026-013',
        'VYG-2026-012',
        'VYG-2026-011',
    ];

    public function show(string $voyageId): Response
    {
        abort_unless(in_array($voyageId, self::DEMO_VOYAGE_IDS, true), 404);

        return Inertia::render('VoyageDetails', [
            'voyageId' => $voyageId,
        ]);
    }
}
