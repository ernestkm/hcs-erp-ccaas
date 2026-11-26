<?php

namespace Workdo\AIAssistant\Support;

use RuntimeException;
use Workdo\AIAssistant\Contracts\AssistantProvider;
use Workdo\AIAssistant\Data\AssistantReplyData;
use Workdo\AIAssistant\Data\AssistantRequestData;
use Workdo\AIAssistant\Providers\Assistants\MockAssistantProvider;
use Workdo\AIAssistant\Providers\Assistants\OpenAICompatibleAssistantProvider;

final class AssistantProviderManager
{
    public function __construct(private readonly VeyraSettings $settings) {}

    public function driver(?string $provider = null, ?int $workspaceId = null): AssistantProvider
    {
        $config = $this->settings->resolve($workspaceId);
        $provider = strtolower((string) ($provider ?: ($config['assistant_provider'] ?? 'mock')));

        return match ($provider) {
            'mock' => new MockAssistantProvider($config),
            'openai', 'openai-compatible' => new OpenAICompatibleAssistantProvider($config),
            default => throw new RuntimeException("Unsupported Veyra assistant provider [{$provider}]."),
        };
    }

    public function reply(AssistantRequestData $request, ?int $workspaceId = null): AssistantReplyData
    {
        return $this->driver(null, $workspaceId)->reply($request);
    }
}
