<?php

namespace Workdo\AIAssistant\Providers\Assistants;

use Workdo\AIAssistant\Contracts\AssistantProvider;
use Workdo\AIAssistant\Data\AssistantReplyData;
use Workdo\AIAssistant\Data\AssistantRequestData;

final class MockAssistantProvider implements AssistantProvider
{
    /**
     * @param  array<string, mixed>  $config
     */
    public function __construct(private readonly array $config = []) {}

    public function name(): string
    {
        return 'mock';
    }

    public function reply(AssistantRequestData $request): AssistantReplyData
    {
        $prompt = '';

        foreach (array_reverse($request->messages) as $message) {
            if (($message['role'] ?? '') === 'user') {
                $prompt = (string) ($message['content'] ?? '');
                break;
            }
        }

        $normalized = strtolower($prompt);

        $reply = match (true) {
            $normalized === '' => 'I am listening. Tell me what you need for this workspace.',
            preg_match('/\b(hello|hi|hey|good morning|good afternoon)\b/', $normalized) === 1 => 'Hello. I am Veyra, your operations assistant. I can explain a record, summarize work, or help plan the next step.',
            str_contains($normalized, 'invoice') => 'I can help with invoices. Open the invoice list to review status and totals, then tell me the invoice number if you want a focused summary.',
            str_contains($normalized, 'leave') || str_contains($normalized, 'attendance') => 'For leave and attendance, check the HRM module first. I can summarize balances or help draft a policy response once you share the employee or period.',
            str_contains($normalized, 'inventory') || str_contains($normalized, 'stock') => 'For inventory, verify the item, warehouse, and available quantity before committing to a transfer or order.',
            str_contains($normalized, 'status') || str_contains($normalized, 'summary') => 'I can summarize the current view. Use the active module and filters as context, and I will keep the response short and operational.',
            default => 'Understood. Here is the short version: confirm the record and owner, check the current status, then take the next allowed action. I can go deeper if you share the module or record.',
        };

        return new AssistantReplyData(
            content: $reply,
            provider: $this->name(),
            model: (string) ($this->config['assistant_model'] ?? 'veyra-ops-1'),
            metadata: ['mocked' => true, 'context' => $request->context],
        );
    }
}
