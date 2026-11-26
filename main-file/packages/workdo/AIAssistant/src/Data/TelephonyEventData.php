<?php

namespace Workdo\AIAssistant\Data;

readonly class TelephonyEventData
{
    /**
     * @param  array<string, mixed>  $payload
     */
    public function __construct(
        public string $provider,
        public string $type,
        public ?string $callSid = null,
        public ?string $from = null,
        public ?string $to = null,
        public ?string $speech = null,
        public ?string $status = null,
        public ?int $workspaceId = null,
        public array $payload = [],
    ) {}
}
