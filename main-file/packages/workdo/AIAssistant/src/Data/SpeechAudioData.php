<?php

namespace Workdo\AIAssistant\Data;

final readonly class SpeechAudioData
{
    /**
     * @param  array<string, mixed>  $metadata
     */
    public function __construct(
        public string $content,
        public string $mimeType,
        public string $provider,
        public string $model,
        public string $voice,
        public array $metadata = [],
    ) {}
}
