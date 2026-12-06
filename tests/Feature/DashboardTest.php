<?php

namespace Tests\Feature;

use App\Models\Admin;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class DashboardTest extends TestCase
{
    use RefreshDatabase;

    public function test_guests_are_redirected_to_the_login_page()
    {
        $response = $this->get(route('dashboard'));
        $response->assertRedirect(route('login'));
    }

    public function test_authenticated_users_can_visit_the_dashboard()
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        $this->get(route('dashboard'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('dashboard')
                ->where('name', $user->name)
                ->where('admin', null));
    }

    public function test_dashboard_receives_the_authenticated_users_admin_profile()
    {
        $user = User::factory()->create();
        $admin = new Admin([
            'user_id' => $user->id,
            'full_name' => 'Taylor Morgan',
            'age' => 32,
            'contact_number' => '555-0100',
            'emergency_contact_number' => '555-0101',
        ]);
        $admin->address = 'Harbor Road';
        $admin->save();
        $this->actingAs($user);

        $this->get(route('dashboard'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('dashboard')
                ->where('name', 'Taylor Morgan')
                ->where('admin.full_name', 'Taylor Morgan'));
    }
}
