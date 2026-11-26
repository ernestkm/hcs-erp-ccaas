<?php

namespace Workdo\AIAssistant\Data;

readonly class AssistantMessageData
{
    /**
     * @param  array<string, mixed>  $metadata
     */
    public function __construct(
        public string $role,
        public string $content,
        public array $metadata = [],
    ) {}

    /**
     * @param  array<string, mixed>  $payload
     */
    public static function fromArray(array $payload): self
    {
        return new self(
            role: (string) ($payload['role'] ?? 'user'),
            content: trim((string) ($payload['content'] ?? '')),
            metadata: (array) ($payload['metadata'] ?? []),
        );
    }
}
