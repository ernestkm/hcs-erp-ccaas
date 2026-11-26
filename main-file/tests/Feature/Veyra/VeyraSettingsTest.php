<?php

namespace Tests\Feature\Veyra;

use App\Models\Setting;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Request;
use Spatie\Permission\Models\Permission;
use Tests\TestCase;
use Workdo\AIAssistant\Http\Controllers\VeyraSettingsController;
use Workdo\AIAssistant\Support\VeyraSettings;

class VeyraSettingsTest extends TestCase
{
    use RefreshDatabase;

    public function test_it_resolves_stored_values_and_maps_the_public_webhook_key(): void
    {
        $workspaceId = User::factory()->create(['type' => 'company'])->id;

        Setting::create([
            'key' => 'veyra_assistant_provider',
            'value' => 'openai-compatible',
            'created_by' => $workspaceId,
            'is_public' => false,
        ]);
        Setting::create([
            'key' => 'veyra_assistant_api_key',
            'value' => 'stored-key',
            'created_by' => $workspaceId,
            'is_public' => false,
        ]);
        Setting::create([
            'key' => 'veyra_webhook_public_url',
            'value' => 'https://erp.example.test/api/webhooks/veyra/voice/fusionpbx/inbound',
            'created_by' => $workspaceId,
            'is_public' => false,
        ]);
        Setting::create([
            'key' => 'veyra_fusionpbx_phone_number',
            'value' => '+15551234567',
            'created_by' => $workspaceId,
            'is_public' => false,
        ]);

        $settings = app(VeyraSettings::class);
        $resolved = $settings->resolve($workspaceId);

        $this->assertSame('openai-compatible', $resolved['assistant_provider']);
        $this->assertSame('stored-key', $resolved['assistant_api_key']);
        $this->assertSame(
            'https://erp.example.test/api/webhooks/veyra/voice/fusionpbx/inbound',
            $resolved['telephony_public_url']
        );
        $this->assertSame('veyra_webhook_public_url', $settings->storedKeyFor('telephony_public_url'));
        $this->assertSame($workspaceId, $settings->workspaceForNumber('+15551234567'));
    }

    public function test_settings_controller_persists_stored_keys_and_masks_secrets(): void
    {
        $user = User::factory()->create(['type' => 'company']);
        Permission::create([
            'name' => 'manage-veyra-voice-settings',
            'guard_name' => 'web',
            'add_on' => 'AIAssistant',
            'module' => 'aiassistant',
            'label' => 'Manage Veyra Voice Settings',
        ]);
        $user->givePermissionTo('manage-veyra-voice-settings');
        $this->actingAs($user);

        $controller = app(VeyraSettingsController::class);

        $redirect = $controller->store(Request::create('/ai-assistant/settings/veyra', 'POST', [
            'settings' => [
                'assistant_provider' => 'openai-compatible',
                'assistant_api_key' => 'secret-5678',
                'telephony_public_url' => 'https://erp.example.test/hook',
            ],
        ]));

        $this->assertSame(302, $redirect->getStatusCode());
        $this->assertDatabaseHas('settings', [
            'key' => 'veyra_assistant_provider',
            'value' => 'openai-compatible',
            'created_by' => $user->id,
        ]);
        $this->assertDatabaseHas('settings', [
            'key' => 'veyra_assistant_api_key',
            'value' => 'secret-5678',
            'created_by' => $user->id,
        ]);
        $this->assertDatabaseHas('settings', [
            'key' => 'veyra_webhook_public_url',
            'value' => 'https://erp.example.test/hook',
            'created_by' => $user->id,
        ]);

        $payload = $controller->index()->getData(true);

        $this->assertSame('••••••5678', $payload['settings']['assistant_api_key']);
        $this->assertSame('veyra_assistant_api_key', $payload['storedKeys']['assistant_api_key']);
        $this->assertContains('assistant_api_key', $payload['maskedFields']);
    }
}
