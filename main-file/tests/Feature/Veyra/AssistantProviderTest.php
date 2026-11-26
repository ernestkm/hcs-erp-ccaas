<?php

namespace Tests\Feature\Veyra;

use Illuminate\Http\Client\Request;
use Illuminate\Support\Facades\Http;
use RuntimeException;
use Tests\TestCase;
use Workdo\AIAssistant\Data\AssistantRequestData;
use Workdo\AIAssistant\Providers\Assistants\MockAssistantProvider;
use Workdo\AIAssistant\Providers\Assistants\OpenAICompatibleAssistantProvider;
use Workdo\AIAssistant\Support\AssistantProviderManager;

class AssistantProviderTest extends TestCase
{
    public function test_mock_provider_returns_contextual_operational_reply(): void
    {
        $provider = new MockAssistantProvider(['assistant_model' => 'veyra-test-1']);

        $reply = $provider->reply(new AssistantRequestData(
            messages: [
                ['role' => 'user', 'content' => 'Can you check inventory?'],
            ],
            context: ['module' => 'Inventory'],
        ));

        $this->assertSame('mock', $reply->provider);
        $this->assertSame('veyra-test-1', $reply->model);
        $this->assertStringContainsString('inventory', strtolower($reply->content));
        $this->assertTrue($reply->metadata['mocked']);
    }

    public function test_openai_compatible_provider_posts_the_configured_payload(): void
    {
        Http::fake([
            'https://api.example.test/v1/chat/completions' => Http::response([
                'choices' => [
                    ['message' => ['content' => 'Delivery is blocked.']],
                ],
                'usage' => ['total_tokens' => 42],
            ], 200),
        ]);

        $provider = new OpenAICompatibleAssistantProvider([
            'assistant_api_key' => 'test-key',
            'assistant_base_url' => 'https://api.example.test/v1',
            'assistant_model' => 'veyra-compatible-1',
            'assistant_system_prompt' => 'Be concise.',
            'assistant_timeout' => 9,
        ]);

        $reply = $provider->reply(new AssistantRequestData(
            messages: [['role' => 'user', 'content' => 'Why is delivery blocked?']],
        ));

        $this->assertSame('Delivery is blocked.', $reply->content);
        $this->assertSame('openai-compatible', $reply->provider);
        $this->assertSame(42, $reply->metadata['usage']['total_tokens']);

        Http::assertSent(function (Request $request): bool {
            $body = $request->data();

            return $request->url() === 'https://api.example.test/v1/chat/completions'
                && $request->hasHeader('Authorization', 'Bearer test-key')
                && ($body['model'] ?? null) === 'veyra-compatible-1'
                && ($body['messages'][0]['content'] ?? null) === 'Be concise.'
                && ($body['messages'][1]['content'] ?? null) === 'Why is delivery blocked?';
        });
    }

    public function test_manager_selects_mock_driver_and_rejects_unknown_providers(): void
    {
        $manager = app(AssistantProviderManager::class);

        $this->assertInstanceOf(MockAssistantProvider::class, $manager->driver('mock'));

        $this->expectException(RuntimeException::class);
        $this->expectExceptionMessage('Unsupported Veyra assistant provider [unknown].');

        $manager->driver('unknown');
    }
}
