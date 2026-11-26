<?php

namespace Tests\Feature\Veyra;

use App\Models\Setting;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;
use Workdo\AIAssistant\Models\AIPhoneCall;

class SelfHostedTelephonyWebhookTest extends TestCase
{
    use RefreshDatabase;

    public function test_fusionpbx_inbound_payload_is_accepted_and_answered_as_json(): void
    {
        $workspaceId = User::factory()->create(['type' => 'company'])->id;

        Setting::create([
            'key' => 'veyra_fusionpbx_phone_number',
            'value' => '+15550000002',
            'created_by' => $workspaceId,
            'is_public' => false,
        ]);
        Setting::create([
            'key' => 'veyra_telephony_webhook_secret',
            'value' => 'fusion-secret',
            'created_by' => $workspaceId,
            'is_public' => false,
        ]);

        $payload = [
            'uuid' => 'fs-call-1',
            'caller_id_number' => '+15550000001',
            'destination_number' => '+15550000002',
            'speech' => 'What is open for today?',
            'domain_uuid' => 'domain-1',
        ];
        $body = json_encode($payload);
        $timestamp = (string) time();

        $response = $this->call(
            'POST',
            route('veyra.voice.inbound', ['provider' => 'fusionpbx']),
            [],
            [],
            [],
            [
                'CONTENT_TYPE' => 'application/json',
                'HTTP_X_VEYRA_TIMESTAMP' => $timestamp,
                'HTTP_X_VEYRA_SIGNATURE' => 'sha256='.hash_hmac('sha256', $timestamp.'.'.$body, 'fusion-secret'),
            ],
            $body
        );

        $response->assertOk();
        $response->assertHeader('Content-Type', 'application/json');
        $response->assertJsonPath('action', 'speak');
        $response->assertJsonPath('provider', 'fusionpbx');
        $response->assertJsonPath('end_call', false);

        $this->assertDatabaseHas('ai_phone_calls', [
            'call_sid' => 'fs-call-1',
            'workspace_id' => $workspaceId,
            'from_number' => '+15550000001',
            'to_number' => '+15550000002',
            'status' => 'in-progress',
        ]);
    }

    public function test_astpp_status_payload_records_hangup_cause(): void
    {
        $workspaceId = User::factory()->create(['type' => 'company'])->id;

        Setting::create([
            'key' => 'veyra_telephony_webhook_secret',
            'value' => 'bridge-token',
            'created_by' => $workspaceId,
            'is_public' => false,
        ]);

        AIPhoneCall::create([
            'workspace_id' => $workspaceId,
            'provider' => 'astpp',
            'call_sid' => 'astpp-call-1',
            'from_number' => '+15550000001',
            'to_number' => '+15550000002',
            'status' => 'in-progress',
        ]);

        $body = json_encode([
            'unique_id' => 'astpp-call-1',
            'account_id' => $workspaceId,
            'caller_id_number' => '+15550000001',
            'destination_number' => '+15550000002',
            'hangup_cause' => 'NORMAL_CLEARING',
        ]);

        $response = $this->call(
            'POST',
            route('veyra.voice.status', ['provider' => 'astpp']),
            [],
            [],
            [],
            [
                'CONTENT_TYPE' => 'application/json',
                'HTTP_X_VEYRA_WEBHOOK_TOKEN' => 'bridge-token',
            ],
            $body
        );

        $response->assertNoContent();
        $this->assertDatabaseHas('ai_phone_calls', [
            'call_sid' => 'astpp-call-1',
            'workspace_id' => $workspaceId,
            'status' => 'NORMAL_CLEARING',
        ]);
    }
}
