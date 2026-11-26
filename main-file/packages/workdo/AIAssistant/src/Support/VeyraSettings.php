<?php

namespace Workdo\AIAssistant\Support;

use App\Models\Setting;
use Illuminate\Support\Facades\Auth;

final class VeyraSettings
{
    private const MAP = [
        'assistant_provider' => ['veyra.assistant.provider', 'veyra_assistant_provider'],
        'assistant_model' => ['veyra.assistant.model', 'veyra_assistant_model'],
        'assistant_api_key' => ['veyra.assistant.api_key', 'veyra_assistant_api_key'],
        'assistant_base_url' => ['veyra.assistant.base_url', 'veyra_assistant_base_url'],
        'assistant_timeout' => ['veyra.assistant.timeout', 'veyra_assistant_timeout'],
        'assistant_system_prompt' => ['veyra.assistant.system_prompt', 'veyra_assistant_system_prompt'],
        'speech_provider' => ['veyra.voice.speech.provider', 'veyra_speech_provider'],
        'speech_api_key' => ['veyra.voice.speech.api_key', 'veyra_speech_api_key'],
        'speech_base_url' => ['veyra.voice.speech.base_url', 'veyra_speech_base_url'],
        'speech_stt_model' => ['veyra.voice.speech.stt_model', 'veyra_speech_stt_model'],
        'speech_tts_model' => ['veyra.voice.speech.tts_model', 'veyra_speech_tts_model'],
        'speech_voice' => ['veyra.voice.speech.voice', 'veyra_speech_voice'],
        'speech_output_format' => ['veyra.voice.speech.output_format', 'veyra_speech_output_format'],
        'speech_timeout' => ['veyra.voice.speech.timeout', 'veyra_speech_timeout'],
        'telephony_provider' => ['veyra.telephony.provider', 'veyra_telephony_provider'],
        'telephony_webhook_secret' => ['veyra.telephony.webhook_secret', 'veyra_telephony_webhook_secret'],
        'telephony_public_url' => ['veyra.telephony.public_url', 'veyra_webhook_public_url'],
        'phone_number' => ['veyra.telephony.phone_number', 'veyra_phone_number'],
        'fusionpbx_domain' => ['veyra.telephony.fusionpbx.domain', 'veyra_fusionpbx_domain'],
        'fusionpbx_base_url' => ['veyra.telephony.fusionpbx.base_url', 'veyra_fusionpbx_base_url'],
        'fusionpbx_api_token' => ['veyra.telephony.fusionpbx.api_token', 'veyra_fusionpbx_api_token'],
        'fusionpbx_phone_number' => ['veyra.telephony.fusionpbx.phone_number', 'veyra_fusionpbx_phone_number'],
        'astpp_account_id' => ['veyra.telephony.astpp.account_id', 'veyra_astpp_account_id'],
        'astpp_base_url' => ['veyra.telephony.astpp.base_url', 'veyra_astpp_base_url'],
        'astpp_api_token' => ['veyra.telephony.astpp.api_token', 'veyra_astpp_api_token'],
        'astpp_phone_number' => ['veyra.telephony.astpp.phone_number', 'veyra_astpp_phone_number'],
    ];

    public const STORED_KEYS = [
        'assistant_provider' => 'veyra_assistant_provider',
        'assistant_model' => 'veyra_assistant_model',
        'assistant_api_key' => 'veyra_assistant_api_key',
        'assistant_base_url' => 'veyra_assistant_base_url',
        'assistant_timeout' => 'veyra_assistant_timeout',
        'assistant_system_prompt' => 'veyra_assistant_system_prompt',
        'speech_provider' => 'veyra_speech_provider',
        'speech_api_key' => 'veyra_speech_api_key',
        'speech_base_url' => 'veyra_speech_base_url',
        'speech_stt_model' => 'veyra_speech_stt_model',
        'speech_tts_model' => 'veyra_speech_tts_model',
        'speech_voice' => 'veyra_speech_voice',
        'speech_output_format' => 'veyra_speech_output_format',
        'speech_timeout' => 'veyra_speech_timeout',
        'telephony_provider' => 'veyra_telephony_provider',
        'telephony_webhook_secret' => 'veyra_telephony_webhook_secret',
        'telephony_public_url' => 'veyra_webhook_public_url',
        'phone_number' => 'veyra_phone_number',
        'fusionpbx_domain' => 'veyra_fusionpbx_domain',
        'fusionpbx_base_url' => 'veyra_fusionpbx_base_url',
        'fusionpbx_api_token' => 'veyra_fusionpbx_api_token',
        'fusionpbx_phone_number' => 'veyra_fusionpbx_phone_number',
        'astpp_account_id' => 'veyra_astpp_account_id',
        'astpp_base_url' => 'veyra_astpp_base_url',
        'astpp_api_token' => 'veyra_astpp_api_token',
        'astpp_phone_number' => 'veyra_astpp_phone_number',
    ];

    private const PHONE_NUMBER_KEYS = [
        'veyra_phone_number',
        'veyra_fusionpbx_phone_number',
        'veyra_astpp_phone_number',
    ];

    /**
     * @return array<string, mixed>
     */
    public function resolve(?int $workspaceId = null): array
    {
        $resolved = [];

        foreach (self::MAP as $key => [$configKey, $storedKey]) {
            $stored = $this->storedValue($storedKey, $workspaceId);
            $resolved[$key] = ($stored !== null && $stored !== '') ? $stored : config($configKey);
        }

        return $resolved;
    }

    public function storedValue(string $key, ?int $workspaceId = null): ?string
    {
        if ($workspaceId === null && Auth::check()) {
            $workspaceId = (int) creatorId();
        }

        if ($workspaceId === null) {
            return null;
        }

        $value = Setting::where('created_by', $workspaceId)->where('key', $key)->value('value');

        return $value === null ? null : (string) $value;
    }

    public function storedKeyFor(string $key): ?string
    {
        return self::STORED_KEYS[$key] ?? null;
    }

    public function workspaceForNumber(?string $number): ?int
    {
        $normalized = $this->normalizeNumber($number);

        if ($normalized === null) {
            return null;
        }

        $settings = Setting::query()
            ->whereIn('key', self::PHONE_NUMBER_KEYS)
            ->get(['key', 'value', 'created_by']);

        foreach ($settings as $setting) {
            if ($this->normalizeNumber($setting->value) === $normalized && $setting->created_by) {
                return (int) $setting->created_by;
            }
        }

        return null;
    }

    private function normalizeNumber(mixed $value): ?string
    {
        if (! is_string($value) || $value === '') {
            return null;
        }

        $number = preg_replace('/[^\d+]/', '', $value) ?? '';

        return $number === '' ? null : $number;
    }
}
