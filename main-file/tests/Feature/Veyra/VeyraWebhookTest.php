<?php

namespace Tests\Feature\Veyra;

use App\Models\Setting;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;
use Workdo\AIAssistant\Models\AIConversation;
use Workdo\AIAssistant\Models\AIPhoneCall;

class VeyraWebhookTest extends TestCase
{
    use RefreshDatabase;

    public function test_mock_inbound_webhook_replies_and_persists_the_call(): void
    {
        $workspaceId = User::factory()->create(['type' => 'company'])->id;

        Setting::create([
            'key' => 'veyra_phone_number',
            'value' => '+15550000002',
            'created_by' => $workspaceId,
            'is_public' => false,
        ]);

        $response = $this->post(route('veyra.voice.inbound', ['provider' => 'mock']), [
            'to' => '+15550000002',
            'call_sid' => 'CA-mock-inbound-1',
            'from' => '+15550000001',
            'speech' => 'hello',
        ]);

        $response->assertOk();
        $response->assertHeader('Content-Type', 'application/xml');
        $response->assertSee('<Response>', false);
        $response->assertSee('Veyra', false);

        $this->assertDatabaseHas('ai_phone_calls', [
            'call_sid' => 'CA-mock-inbound-1',
            'workspace_id' => $workspaceId,
            'status' => 'in-progress',
        ]);
        $this->assertDatabaseHas('ai_messages', [
            'role' => 'user',
            'content' => 'hello',
            'workspace_id' => $workspaceId,
        ]);
        $this->assertSame(1, AIConversation::query()->count());
    }

    public function test_mock_webhook_rejects_an_invalid_token(): void
    {
        $workspaceId = User::factory()->create(['type' => 'company'])->id;

        Setting::create([
            'key' => 'veyra_telephony_webhook_secret',
            'value' => 'expected-secret',
            'created_by' => $workspaceId,
            'is_public' => false,
        ]);

        $response = $this->post(route('veyra.voice.inbound', ['provider' => 'mock']), [
            'workspace_id' => $workspaceId,
            'call_sid' => 'CA-mock-rejected',
            'speech' => 'hello',
        ], [
            'X-Veyra-Webhook-Token' => 'wrong-secret',
        ]);

        $response->assertUnauthorized();
        $this->assertSame(0, AIConversation::query()->count());
        $this->assertSame(0, AIPhoneCall::query()->count());
    }

    public function test_status_webhook_records_the_call_status(): void
    {
        AIPhoneCall::create([
            'workspace_id' => 7,
            'provider' => 'mock',
            'call_sid' => 'CA-mock-status-1',
            'from_number' => '+15550000001',
            'to_number' => '+15550000002',
            'status' => 'in-progress',
        ]);

        $response = $this->post(route('veyra.voice.status', ['provider' => 'mock']), [
            'workspace_id' => 7,
            'call_sid' => 'CA-mock-status-1',
            'status' => 'completed',
        ]);

        $response->assertStatus(204);
        $this->assertDatabaseHas('ai_phone_calls', [
            'call_sid' => 'CA-mock-status-1',
            'workspace_id' => 7,
            'status' => 'completed',
        ]);
    }
}
