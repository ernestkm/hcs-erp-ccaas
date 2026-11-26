<?php

namespace Workdo\AIAssistant\Providers\Speech;

use Illuminate\Http\Client\PendingRequest;
use Illuminate\Http\Client\Response;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Http;
use RuntimeException;
use Workdo\AIAssistant\Contracts\SpeechProvider;
use Workdo\AIAssistant\Data\SpeechAudioData;
use Workdo\AIAssistant\Data\SpeechTranscriptData;

final class OpenAICompatibleSpeechProvider implements SpeechProvider
{
    /** @param array<string, mixed> $config */
    public function __construct(private readonly array $config = []) {}

    public function name(): string
    {
        return 'openai-compatible';
    }

    public function transcribe(UploadedFile $audio, ?string $language = null): SpeechTranscriptData
    {
        $path = (string) ($audio->getRealPath() ?: $audio->path());
        $stream = fopen($path, 'r');
        if ($stream === false) {
            throw new RuntimeException('Unable to read the uploaded speech file.');
        }

        $response = $this->request()
            ->attach(
                'file',
                $stream,
                $audio->getClientOriginalName() ?: 'speech.webm',
            )
            ->post($this->url('audio/transcriptions'), array_filter([
                'model' => $this->config['speech_stt_model'] ?? 'whisper-1',
                'language' => $language,
            ]));

        $this->throwOnFailure($response, 'speech transcription');
        $text = (string) ($response->json('text') ?? '');

        return new SpeechTranscriptData(
            text: $text,
            provider: $this->name(),
            model: (string) ($this->config['speech_stt_model'] ?? 'whisper-1'),
            language: $language,
            metadata: ['mode' => 'http', 'status' => $response->status()],
        );
    }

    public function synthesize(string $text, ?string $voice = null): SpeechAudioData
    {
        $model = (string) ($this->config['speech_tts_model'] ?? 'gpt-4o-mini-tts');
        $selectedVoice = $voice ?: (string) ($this->config['speech_voice'] ?? 'alloy');

        $response = $this->request()->post($this->url('audio/speech'), [
            'model' => $model,
            'voice' => $selectedVoice,
            'input' => $text,
            'format' => $this->config['speech_output_format'] ?? 'mp3',
        ]);

        $this->throwOnFailure($response, 'speech synthesis');

        $format = (string) ($this->config['speech_output_format'] ?? 'mp3');
        $mime = match ($format) {
            'wav' => 'audio/wav',
            'flac' => 'audio/flac',
            'opus' => 'audio/opus',
            'pcm' => 'audio/pcm',
            default => 'audio/mpeg',
        };

        return new SpeechAudioData(
            content: $response->body(),
            mimeType: $mime,
            provider: $this->name(),
            model: $model,
            voice: $selectedVoice,
            metadata: ['mode' => 'http', 'status' => $response->status(), 'format' => $format],
        );
    }

    private function request(): PendingRequest
    {
        $request = Http::timeout((int) ($this->config['speech_timeout'] ?? 30));

        $apiKey = trim((string) ($this->config['speech_api_key'] ?? ''));
        if ($apiKey !== '') {
            $request = $request->withToken($apiKey);
        }

        return $request;
    }

    private function url(string $path): string
    {
        $baseUrl = rtrim((string) ($this->config['speech_base_url'] ?? ''), '/');
        if ($baseUrl === '') {
            throw new RuntimeException('Speech provider base URL is not configured.');
        }

        return str_ends_with($baseUrl, '/v1') ? $baseUrl.'/'.$path : $baseUrl.'/v1/'.$path;
    }

    private function throwOnFailure(Response $response, string $operation): void
    {
        if ($response->successful()) {
            return;
        }

        throw new RuntimeException(
            sprintf('Veyra %s failed with HTTP %d: %s', $operation, $response->status(), substr($response->body(), 0, 500)),
        );
    }
}
