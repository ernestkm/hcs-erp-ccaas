<?php

namespace Workdo\AIAssistant\Data;

final readonly class SpeechTranscriptData
{
    /**
     * @param  array<string, mixed>  $metadata
     */
    public function __construct(
        public string $text,
        public string $provider,
        public string $model,
        public ?string $language = null,
        public array $metadata = [],
    ) {}
}
