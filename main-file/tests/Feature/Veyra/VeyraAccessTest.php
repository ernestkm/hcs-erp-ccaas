<?php

namespace Tests\Feature\Veyra;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Spatie\Permission\Models\Permission;
use Tests\TestCase;
use Workdo\AIAssistant\Database\Seeders\PermissionTableSeeder;
use Workdo\AIAssistant\Http\Controllers\AIConversationController;

class VeyraAccessTest extends TestCase
{
    use RefreshDatabase;

    public function test_original_and_veyra_routes_are_registered(): void
    {
        foreach ([
            'ai-assistant.settings.index',
            'ai-assistant.settings.store',
            'ai-assistant.generate',
            'ai-assistant.conversations.index',
            'ai-assistant.conversations.store',
            'ai-assistant.conversations.show',
            'ai-assistant.conversations.destroy',
            'ai-assistant.messages.store',
            'ai-assistant.voice.index',
            'ai-assistant.voice.simulate',
            'ai-assistant.settings.veyra.index',
            'ai-assistant.settings.veyra.store',
            'veyra.voice.inbound',
            'veyra.voice.status',
        ] as $routeName) {
            $this->assertTrue(Route::has($routeName), "Missing route [{$routeName}].");
        }
    }

    public function test_permission_seeder_keeps_original_permissions_and_adds_veyra_permissions(): void
    {
        $this->seed(PermissionTableSeeder::class);

        foreach ([
            'manage-ai-assistant-settings',
            'edit-ai-assistant-settings',
            'use-veyra-assistant',
            'manage-veyra-voice-settings',
        ] as $permissionName) {
            $this->assertDatabaseHas('permissions', [
                'name' => $permissionName,
                'guard_name' => 'web',
                'add_on' => 'AIAssistant',
            ]);
        }
    }

    public function test_conversation_controller_denies_users_without_the_veyra_permission(): void
    {
        $user = User::factory()->create(['type' => 'company']);
        $this->actingAs($user);

        $response = app(AIConversationController::class)->index();

        $this->assertSame(302, $response->getStatusCode());
        $this->assertSame(route('dashboard'), $response->headers->get('Location'));
    }

    public function test_conversation_controller_starts_a_conversation_with_the_veyra_permission(): void
    {
        $user = User::factory()->create(['type' => 'company']);
        Permission::create([
            'name' => 'use-veyra-assistant',
            'guard_name' => 'web',
            'add_on' => 'AIAssistant',
            'module' => 'aiassistant',
            'label' => 'Use Veyra Assistant',
        ]);
        $user->givePermissionTo('use-veyra-assistant');
        $this->actingAs($user);

        $response = app(AIConversationController::class)->store(Request::create('/ai-assistant/conversations', 'POST', [
            'message' => 'Check inventory',
        ]));

        $this->assertSame(302, $response->getStatusCode());
        $this->assertDatabaseHas('ai_conversations', [
            'workspace_id' => $user->id,
            'user_id' => $user->id,
            'channel' => 'browser',
        ]);
        $this->assertDatabaseHas('ai_messages', [
            'role' => 'user',
            'content' => 'Check inventory',
        ]);
        $this->assertDatabaseHas('ai_messages', [
            'role' => 'assistant',
        ]);
    }
}
