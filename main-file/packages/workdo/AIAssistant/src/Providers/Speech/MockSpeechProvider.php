<?php

namespace Workdo\AIAssistant\Providers\Speech;

use Illuminate\Http\UploadedFile;
use Workdo\AIAssistant\Contracts\SpeechProvider;
use Workdo\AIAssistant\Data\SpeechAudioData;
use Workdo\AIAssistant\Data\SpeechTranscriptData;

final class MockSpeechProvider implements SpeechProvider
{
    /**
     * @param  array<string, mixed>  $config
     */
    public function __construct(private readonly array $config = []) {}

    public function name(): string
    {
        return 'mock';
    }

    public function transcribe(UploadedFile $audio, ?string $language = null): SpeechTranscriptData
    {
        return new SpeechTranscriptData(
            text: '',
            provider: $this->name(),
            model: 'mock-stt-1',
            language: $language,
            metadata: [
                'mode' => 'mock',
                'filename' => $audio->getClientOriginalName(),
                'size' => $audio->getSize(),
                'note' => 'Configure an OpenAI-compatible speech provider for real transcription.',
            ],
        );
    }

    public function synthesize(string $text, ?string $voice = null): SpeechAudioData
    {
        return new SpeechAudioData(
            content: $this->silence(),
            mimeType: 'audio/wav',
            provider: $this->name(),
            model: 'mock-tts-1',
            voice: $voice ?? 'veyra',
            metadata: [
                'mode' => 'mock',
                'characters' => mb_strlen($text),
                'note' => 'Configure an OpenAI-compatible speech provider for real audio.',
            ],
        );
    }

    private function silence(): string
    {
        $sampleRate = 8000;
        $data = str_repeat("\x00\x00", (int) ($sampleRate / 2));

        return 'RIFF'.pack('V', 36 + strlen($data)).'WAVE'
            .'fmt '.pack('VvvVVvv', 16, 1, 1, $sampleRate, $sampleRate * 2, 2, 16)
            .'data'.pack('V', strlen($data)).$data;
    }
}
