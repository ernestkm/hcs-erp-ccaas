<?php

namespace Workdo\AIAssistant\Contracts;

use Illuminate\Http\UploadedFile;
use Workdo\AIAssistant\Data\SpeechAudioData;
use Workdo\AIAssistant\Data\SpeechTranscriptData;

interface SpeechProvider
{
    public function name(): string;

    public function transcribe(UploadedFile $audio, ?string $language = null): SpeechTranscriptData;

    public function synthesize(string $text, ?string $voice = null): SpeechAudioData;
}
