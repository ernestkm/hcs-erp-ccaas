<?php

namespace Workdo\AIAssistant\Providers\Assistants;

use Illuminate\Support\Facades\Http;
use RuntimeException;
use Workdo\AIAssistant\Contracts\AssistantProvider;
use Workdo\AIAssistant\Data\AssistantReplyData;
use Workdo\AIAssistant\Data\AssistantRequestData;

final class OpenAICompatibleAssistantProvider implements AssistantProvider
{
    /**
     * @param  array<string, mixed>  $config
     */
    public function __construct(private readonly array $config = []) {}

    public function name(): string
    {
        return 'openai-compatible';
    }

    public function reply(AssistantRequestData $request): AssistantReplyData
    {
        $apiKey = (string) ($this->config['assistant_api_key'] ?? '');

        if ($apiKey === '') {
            throw new RuntimeException('Veyra assistant API key is not configured.');
        }

        $baseUrl = rtrim((string) ($this->config['assistant_base_url'] ?? 'https://api.openai.com/v1'), '/');
        $model = (string) ($this->config['assistant_model'] ?? 'gpt-4o-mini');

        $response = Http::withToken($apiKey)
            ->timeout((int) ($this->config['assistant_timeout'] ?? 15))
            ->post($baseUrl.'/chat/completions', [
                'model' => $model,
                'messages' => array_merge([
                    ['role' => 'system', 'content' => (string) ($this->config['assistant_system_prompt'] ?? 'You are a concise operations assistant.')],
                ], $request->messages),
                'temperature' => 0.3,
            ]);

        if (! $response->successful()) {
            throw new RuntimeException('Veyra assistant provider returned HTTP '.$response->status().'.');
        }

        $content = trim((string) data_get($response->json(), 'choices.0.message.content', ''));

        if ($content === '') {
            throw new RuntimeException('Veyra assistant provider returned an empty response.');
        }

        return new AssistantReplyData(
            content: $content,
            provider: $this->name(),
            model: $model,
            metadata: ['usage' => $response->json('usage') ?? [], 'locale' => $request->locale],
        );
    }
}
