<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class VoyageTest extends TestCase
{
    use RefreshDatabase;

    public function test_guests_are_redirected_to_sign_in(): void
    {
        $this->get(route('voyages.show', 'VYG-2026-014'))
            ->assertRedirect(route('login'));
    }

    public function test_verified_staff_can_view_a_known_voyage(): void
    {
        $user = User::factory()->create([
            'email_verified_at' => now(),
        ]);

        $this->actingAs($user)
            ->get(route('voyages.show', 'VYG-2026-014'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('VoyageDetails')
                ->where('voyageId', 'VYG-2026-014'));
    }

    public function test_verified_staff_can_view_other_listed_voyages(): void
    {
        $user = User::factory()->create([
            'email_verified_at' => now(),
        ]);

        $this->actingAs($user)
            ->get(route('voyages.show', 'VYG-2026-013'))
            ->assertOk();
    }

    public function test_unknown_voyages_return_not_found(): void
    {
        $user = User::factory()->create([
            'email_verified_at' => now(),
        ]);

        $this->actingAs($user)
            ->get(route('voyages.show', 'VYG-2026-999'))
            ->assertNotFound();
    }
}
