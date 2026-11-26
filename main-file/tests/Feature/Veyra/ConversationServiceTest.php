<?php

namespace Tests\Feature\Veyra;

use Illuminate\Foundation\Testing\RefreshDatabase;
use RuntimeException;
use Tests\TestCase;
use Workdo\AIAssistant\Data\TelephonyEventData;
use Workdo\AIAssistant\Models\AIConversation;
use Workdo\AIAssistant\Models\AIPhoneCall;
use Workdo\AIAssistant\Services\ConversationService;

class ConversationServiceTest extends TestCase
{
    use RefreshDatabase;

    public function test_it_persists_a_conversation_with_user_and_assistant_messages(): void
    {
        $service = app(ConversationService::class);
        $conversation = $service->create(7, 11, 'Inventory question');

        $reply = $service->reply($conversation, 'Check stock levels', ['module' => 'Inventory']);

        $this->assertSame('mock', $reply->provider);
        $this->assertSame('veyra-ops-1', $reply->model);
        $this->assertCount(2, $conversation->messages()->oldest()->get());
        $this->assertDatabaseHas('ai_messages', [
            'conversation_id' => $conversation->id,
            'workspace_id' => 7,
            'role' => 'user',
            'content' => 'Check stock levels',
        ]);
        $this->assertDatabaseHas('ai_messages', [
            'conversation_id' => $conversation->id,
            'workspace_id' => 7,
            'role' => 'assistant',
            'content' => $reply->content,
        ]);

        $conversation->refresh();

        $this->assertSame('mock', $conversation->provider);
        $this->assertSame('veyra-ops-1', $conversation->model);
    }

    public function test_find_is_scoped_to_workspace_and_user(): void
    {
        $service = app(ConversationService::class);
        $conversation = $service->create(7, 11, 'Scoped conversation');

        $found = $service->find($conversation->id, 7, 11);

        $this->assertTrue($found->is($conversation));

        $this->expectException(RuntimeException::class);
        $this->expectExceptionMessage('Conversation not found.');

        $service->find($conversation->id, 8, 11);
    }

    public function test_voice_turn_reuses_a_call_conversation_and_records_status(): void
    {
        $service = app(ConversationService::class);

        $event = new TelephonyEventData(
            provider: 'mock',
            type: 'inbound',
            callSid: 'CA-veyra-1',
            from: '+15550000001',
            to: '+15550000002',
            speech: 'hello',
            status: 'in-progress',
            workspaceId: 7,
            payload: ['CallSid' => 'CA-veyra-1'],
        );

        $reply = $service->handleVoiceTurn($event, 7);

        $this->assertStringContainsString('Veyra', $reply->content);
        $this->assertSame(1, AIConversation::query()->count());

        $call = AIPhoneCall::query()->callSid('CA-veyra-1')->firstOrFail();

        $this->assertSame('phone', $call->conversation->channel);
        $this->assertSame('+15550000001', $call->from_number);
        $this->assertSame('+15550000002', $call->to_number);

        $service->handleVoiceTurn($event, 7);

        $this->assertSame(1, AIConversation::query()->count());
        $this->assertSame($call->conversation_id, AIPhoneCall::query()->callSid('CA-veyra-1')->value('conversation_id'));

        $service->recordStatus(new TelephonyEventData(
            provider: 'mock',
            type: 'status',
            callSid: 'CA-veyra-1',
            status: 'completed',
            workspaceId: 7,
            payload: ['CallSid' => 'CA-veyra-1'],
        ), 7);

        $this->assertDatabaseHas('ai_phone_calls', [
            'call_sid' => 'CA-veyra-1',
            'status' => 'completed',
            'workspace_id' => 7,
        ]);
    }
}
