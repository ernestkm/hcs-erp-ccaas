<?php

namespace Workdo\AIAssistant\Database\Seeders;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Artisan;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class PermissionTableSeeder extends Seeder
{
    public function run()
    {
        Model::unguard();
        Artisan::call('cache:clear');

        $permission = [
            ['name' => 'manage-ai-assistant-settings', 'module' => 'aiassistant', 'label' => 'Manage AI Assistant Settings'],
            ['name' => 'edit-ai-assistant-settings', 'module' => 'aiassistant', 'label' => 'Edit AI Assistant Settings'],
            ['name' => 'use-veyra-assistant', 'module' => 'aiassistant', 'label' => 'Use Veyra Assistant'],
            ['name' => 'manage-veyra-voice-settings', 'module' => 'aiassistant', 'label' => 'Manage Veyra Voice Settings'],
        ];

        $companyRole = Role::where('name', 'company')->first();

        foreach ($permission as $perm) {
            $permission_obj = Permission::firstOrCreate(
                ['name' => $perm['name'], 'guard_name' => 'web'],
                [
                    'module' => $perm['module'],
                    'label' => $perm['label'],
                    'add_on' => 'AIAssistant',
                    'created_at' => now(),
                    'updated_at' => now(),
                ]
            );

            if ($companyRole && ! $companyRole->hasPermissionTo($permission_obj)) {
                $companyRole->givePermissionTo($permission_obj);
            }
        }
    }
}
