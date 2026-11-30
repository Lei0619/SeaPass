<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

class RoleSeeder extends Seeder
{
    public function run(): void
    {
        app(PermissionRegistrar::class)->forgetCachedPermissions();

        $permissions = [
            // Dashboard
            'view dashboard',

            // Boat operations
            'view assigned boat',
            'view voyages',

            // Passenger management
            'view passengers',

            // RFID management
            'view rfid cards',
            'assign rfid cards',

            // Boarding operations
            'view boarding records',
            'manage boarding records',
            'view passenger manifest',

            // Emergency management
            'view emergency records',
            'manage emergency records',

            // System management
            'manage boats',
            'assign admins to boats',
            'manage users',
            'manage routes',
            'manage stops',
            'manage system settings',
        ];

        foreach ($permissions as $permission) {
            Permission::firstOrCreate([
                'name' => $permission,
                'guard_name' => 'web',
            ]);
        }

        $adminRole = Role::firstOrCreate([
            'name' => 'admin',
            'guard_name' => 'web',
        ]);

        $superAdminRole = Role::firstOrCreate([
            'name' => 'super_admin',
            'guard_name' => 'web',
        ]);

        // Admin permissions
        $adminRole->syncPermissions([
            'view dashboard',
            'view assigned boat',
            'view voyages',
            'view passengers',
            'view rfid cards',
            'assign rfid cards',
            'view boarding records',
            'manage boarding records',
            'view passenger manifest',
            'view emergency records',
            'manage emergency records',
        ]);

        // Super Admin gets all permissions
        $superAdminRole->syncPermissions($permissions);

        app(PermissionRegistrar::class)->forgetCachedPermissions();
    }
}
