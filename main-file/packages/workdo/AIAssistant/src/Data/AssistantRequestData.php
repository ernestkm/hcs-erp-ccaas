<?php

namespace Workdo\AIAssistant\Data;

readonly class AssistantRequestData
{
    /**
     * @param  array<int, array{role: string, content: string}>  $messages
     * @param  array<string, mixed>  $context
     * @param  array<string, mixed>  $metadata
     */
    public function __construct(
        public array $messages,
        public array $context = [],
        public array $metadata = [],
        public string $locale = 'en',
    ) {}

    public static function fromArray(array $payload): self
    {
        $messages = [];

        foreach ($payload['messages'] ?? [] as $message) {
            if (! is_array($message)) {
                continue;
            }

            $role = (string) ($message['role'] ?? 'user');
            $content = trim((string) ($message['content'] ?? ''));

            if ($content === '') {
                continue;
            }

            $messages[] = ['role' => $role, 'content' => $content];
        }

        return new self(
            messages: $messages,
            context: (array) ($payload['context'] ?? []),
            metadata: (array) ($payload['metadata'] ?? []),
            locale: (string) ($payload['locale'] ?? 'en'),
        );
    }
}
