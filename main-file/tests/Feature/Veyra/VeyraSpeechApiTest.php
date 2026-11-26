<?php

namespace Tests\Feature\Veyra;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class VeyraSpeechApiTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();

        config()->set('veyra.voice.api_key', 'voice-api-key');
        config()->set('veyra.voice.speech.provider', 'mock');
    }

    public function test_health_endpoint_reports_the_speech_service_without_revealing_secrets(): void
    {
        $response = $this->getJson(route('veyra.voice.api.health'));

        $response->assertOk();
        $response->assertJsonPath('service', 'veyra-voice-api');
        $response->assertJsonPath('api_key_configured', true);
        $response->assertJsonMissing(['voice-api-key']);
    }

    public function test_mock_speech_to_text_returns_a_transcript_envelope(): void
    {
        $response = $this->post(route('veyra.voice.api.stt'), [
            'audio' => UploadedFile::fake()->create('speech.webm', 12, 'audio/webm'),
            'language' => 'en',
        ], ['X-Veyra-API-Key' => 'voice-api-key']);

        $response->assertOk();
        $response->assertJsonPath('provider', 'mock');
        $response->assertJsonPath('model', 'mock-stt-1');
        $response->assertJsonPath('language', 'en');
        $response->assertJsonPath('metadata.mode', 'mock');
    }

    public function test_mock_text_to_speech_returns_audio_bytes(): void
    {
        $response = $this->withHeaders(['X-Veyra-API-Key' => 'voice-api-key'])
            ->postJson(route('veyra.voice.api.tts'), [
                'text' => 'Operations, spoken.',
                'voice' => 'veyra',
            ]);

        $response->assertOk();
        $response->assertHeader('Content-Type', 'audio/wav');
        $response->assertHeader('X-Veyra-Provider', 'mock');
        $response->assertHeader('X-Veyra-Voice', 'veyra');
        $this->assertStringStartsWith('RIFF', $response->getContent());
    }

    public function test_invalid_api_key_is_rejected(): void
    {
        $response = $this->withHeaders(['X-Veyra-API-Key' => 'wrong-key'])
            ->postJson(route('veyra.voice.api.tts'), ['text' => 'Hello']);

        $response->assertUnauthorized();
    }

    public function test_openai_compatible_speech_provider_is_used_when_selected(): void
    {
        config()->set('veyra.voice.speech.provider', 'openai-compatible');
        config()->set('veyra.voice.speech.base_url', 'https://api.example.test/v1');

        Http::fake([
            'api.example.test/v1/audio/transcriptions' => Http::response(['text' => 'spoken result'], 200),
            'api.example.test/v1/audio/speech' => Http::response('audio-bytes', 200),
        ]);

        $transcript = $this->post(route('veyra.voice.api.stt'), [
            'audio' => UploadedFile::fake()->create('speech.webm', 12, 'audio/webm'),
            'provider' => 'openai-compatible',
        ], ['Authorization' => 'Bearer voice-api-key']);

        $transcript->assertOk();
        $transcript->assertJsonPath('text', 'spoken result');
        $transcript->assertJsonPath('provider', 'openai-compatible');

        $audio = $this->withHeaders(['X-Veyra-API-Key' => 'voice-api-key'])
            ->postJson(route('veyra.voice.api.tts'), [
                'text' => 'spoken result',
                'provider' => 'openai-compatible',
            ]);

        $audio->assertOk();
        $audio->assertHeader('X-Veyra-Provider', 'openai-compatible');
        $this->assertSame('audio-bytes', $audio->getContent());
    }
}
