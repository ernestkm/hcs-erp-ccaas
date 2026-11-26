<?php

namespace Workdo\AIAssistant\Services;

use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;
use RuntimeException;
use Workdo\AIAssistant\Data\AssistantReplyData;
use Workdo\AIAssistant\Data\AssistantRequestData;
use Workdo\AIAssistant\Data\TelephonyEventData;
use Workdo\AIAssistant\Models\AIConversation;
use Workdo\AIAssistant\Models\AIMessage;
use Workdo\AIAssistant\Models\AIPhoneCall;
use Workdo\AIAssistant\Support\AssistantProviderManager;

final class ConversationService
{
    public function __construct(private readonly AssistantProviderManager $assistant) {}

    public function index(int $workspaceId, int $userId, int $perPage = 25): LengthAwarePaginator
    {
        return AIConversation::query()
            ->forWorkspace($workspaceId)
            ->forUser($userId)
            ->withCount('messages')
            ->latest()
            ->paginate($perPage);
    }

    public function create(int $workspaceId, int $userId, string $title, string $channel = 'browser', array $metadata = []): AIConversation
    {
        return AIConversation::create([
            'workspace_id' => $workspaceId,
            'user_id' => $userId,
            'title' => $title,
            'channel' => $channel,
            'provider' => null,
            'model' => null,
            'status' => 'active',
            'metadata' => $metadata,
        ]);
    }

    public function find(int $conversationId, int $workspaceId, ?int $userId = null): AIConversation
    {
        $query = AIConversation::query()->forWorkspace($workspaceId)->whereKey($conversationId);

        if ($userId !== null) {
            $query->forUser($userId);
        }

        $conversation = $query->first();

        if (! $conversation) {
            throw new RuntimeException('Conversation not found.');
        }

        return $conversation;
    }

    public function messages(AIConversation $conversation): Collection
    {
        return $conversation->messages()->oldest()->get();
    }

    public function reply(
        AIConversation $conversation,
        string $content,
        array $context = [],
        ?int $workspaceId = null
    ): AssistantReplyData {
        $content = trim($content);

        if ($content === '') {
            throw new RuntimeException('Message cannot be empty.');
        }

        $this->addMessage($conversation, 'user', $content, ['context' => $context]);

        $history = $conversation->messages()
            ->oldest()
            ->limit(12)
            ->get()
            ->map(fn (AIMessage $message): array => [
                'role' => $message->role,
                'content' => $message->content,
            ])
            ->all();

        $request = new AssistantRequestData(
            messages: $history,
            context: $context,
            metadata: [
                'conversation_id' => $conversation->id,
                'channel' => $conversation->channel,
            ],
            locale: (string) app()->getLocale(),
        );

        $reply = $this->assistant->reply($request, $workspaceId ?? $conversation->workspace_id);

        $this->addMessage($conversation, 'assistant', $reply->content, [
            'provider' => $reply->provider,
            'model' => $reply->model,
        ]);

        $conversation->update([
            'provider' => $reply->provider,
            'model' => $reply->model,
        ]);

        return $reply;
    }

    public function handleVoiceTurn(TelephonyEventData $event, ?int $workspaceId): AssistantReplyData
    {
        $workspaceId ??= $event->workspaceId;
        $callSid = $event->callSid;
        $existing = $callSid ? AIPhoneCall::query()->callSid($callSid)->first() : null;

        if ($existing?->conversation_id) {
            $conversation = $this->find((int) $existing->conversation_id, (int) $workspaceId);
        } else {
            $conversation = $this->create(
                workspaceId: (int) $workspaceId,
                userId: 0,
                title: 'Phone call '.($callSid ?? ''),
                channel: 'phone',
                metadata: ['provider' => $event->provider],
            );
        }

        $reply = $this->reply(
            conversation: $conversation,
            content: $event->speech ?? 'Hello',
            context: [
                'channel' => 'phone',
                'call_sid' => $callSid,
                'from' => $event->from,
                'to' => $event->to,
            ],
            workspaceId: $workspaceId,
        );

        if ($callSid) {
            AIPhoneCall::updateOrCreate(
                [
                    'provider' => $event->provider,
                    'call_sid' => $callSid,
                ],
                [
                    'conversation_id' => $conversation->id,
                    'workspace_id' => $workspaceId,
                    'from_number' => $event->from,
                    'to_number' => $event->to,
                    'direction' => 'inbound',
                    'status' => $event->status ?? 'in-progress',
                    'metadata' => $event->payload,
                ]
            );
        }

        return $reply;
    }

    public function recordStatus(TelephonyEventData $event, ?int $workspaceId): void
    {
        if (! $event->callSid) {
            return;
        }

        AIPhoneCall::query()->callSid($event->callSid)->update([
            'status' => $event->status,
            'workspace_id' => $workspaceId,
            'metadata' => $event->payload,
        ]);
    }

    public function destroy(int $conversationId, int $workspaceId, ?int $userId = null): void
    {
        $this->find($conversationId, $workspaceId, $userId)->delete();
    }

    private function addMessage(AIConversation $conversation, string $role, string $content, array $metadata = []): AIMessage
    {
        return $conversation->messages()->create([
            'workspace_id' => $conversation->workspace_id,
            'role' => $role,
            'content' => $content,
            'metadata' => $metadata,
        ]);
    }
}
