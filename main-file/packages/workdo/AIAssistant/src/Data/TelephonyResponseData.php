<?php

namespace Workdo\AIAssistant\Data;

readonly class TelephonyResponseData
{
    /**
     * @param  array<string, mixed>  $metadata
     */
    public function __construct(
        public string $message,
        public bool $endCall = false,
        public array $metadata = [],
    ) {}
}
