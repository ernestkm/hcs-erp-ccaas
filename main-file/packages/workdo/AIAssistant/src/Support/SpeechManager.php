<?php

namespace Workdo\AIAssistant\Support;

use RuntimeException;
use Workdo\AIAssistant\Contracts\SpeechProvider;
use Workdo\AIAssistant\Providers\Speech\MockSpeechProvider;
use Workdo\AIAssistant\Providers\Speech\OpenAICompatibleSpeechProvider;

final class SpeechManager
{
    public function __construct(private readonly VeyraSettings $settings) {}

    public function driver(?string $provider = null, ?int $workspaceId = null): SpeechProvider
    {
        $config = $this->settings->resolve($workspaceId);
        $provider = strtolower((string) ($provider ?: ($config['speech_provider'] ?? 'mock')));

        return match ($provider) {
            'mock' => new MockSpeechProvider($config),
            'openai', 'openai-compatible' => new OpenAICompatibleSpeechProvider($config),
            default => throw new RuntimeException("Unsupported Veyra speech provider [{$provider}]."),
        };
    }
}
