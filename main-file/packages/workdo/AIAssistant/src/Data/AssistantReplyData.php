<?php

namespace Workdo\AIAssistant\Data;

readonly class AssistantReplyData
{
    /**
     * @param  array<string, mixed>  $metadata
     */
    public function __construct(
        public string $content,
        public string $provider,
        public string $model,
        public array $metadata = [],
    ) {}
}
