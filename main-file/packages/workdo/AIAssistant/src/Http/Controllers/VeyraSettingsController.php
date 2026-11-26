<?php

namespace Workdo\AIAssistant\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Workdo\AIAssistant\Support\VeyraSettings;

final class VeyraSettingsController extends Controller
{
    public function __construct(private readonly VeyraSettings $settings) {}

    public function index(): JsonResponse|RedirectResponse
    {
        if (! $this->canManage()) {
            return $this->deniedJson();
        }

        $config = $this->settings->resolve($this->workspaceId());

        return response()->json([
            'providers' => [
                'assistant' => [
                    ['value' => 'mock', 'label' => 'Mock (safe demo)'],
                    ['value' => 'openai-compatible', 'label' => 'OpenAI-compatible API'],
                ],
                'speech' => [
                    ['value' => 'mock', 'label' => 'Mock speech (safe demo)'],
                    ['value' => 'openai-compatible', 'label' => 'OpenAI-compatible speech API'],
                ],
                'telephony' => [
                    ['value' => 'mock', 'label' => 'Mock simulator'],
                    ['value' => 'fusionpbx', 'label' => 'FusionPBX (self-hosted)'],
                    ['value' => 'astpp', 'label' => 'ASTPP (self-hosted)'],
                ],
            ],
            'settings' => $this->mask($config),
            'storedKeys' => VeyraSettings::STORED_KEYS,
            'maskedFields' => [
                'assistant_api_key',
                'speech_api_key',
                'telephony_webhook_secret',
                'fusionpbx_api_token',
                'astpp_api_token',
            ],
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        if (! $this->canManage()) {
            return redirect()->route('dashboard')->with('error', __('Permission denied'));
        }

        $settings = (array) $request->input('settings', []);

        $validator = Validator::make($settings, [
            'assistant_provider' => ['sometimes', 'string', 'in:mock,openai-compatible'],
            'assistant_model' => ['sometimes', 'string', 'max:128'],
            'assistant_api_key' => ['sometimes', 'nullable', 'string', 'max:1000'],
            'assistant_base_url' => ['sometimes', 'nullable', 'url', 'max:1000'],
            'assistant_timeout' => ['sometimes', 'integer', 'min:1', 'max:120'],
            'assistant_system_prompt' => ['sometimes', 'nullable', 'string', 'max:4000'],
            'speech_provider' => ['sometimes', 'string', 'in:mock,openai-compatible'],
            'speech_api_key' => ['sometimes', 'nullable', 'string', 'max:1000'],
            'speech_base_url' => ['sometimes', 'nullable', 'url', 'max:1000'],
            'speech_stt_model' => ['sometimes', 'nullable', 'string', 'max:128'],
            'speech_tts_model' => ['sometimes', 'nullable', 'string', 'max:128'],
            'speech_voice' => ['sometimes', 'nullable', 'string', 'max:64'],
            'speech_output_format' => ['sometimes', 'nullable', 'string', 'in:mp3,wav,flac,opus,pcm'],
            'speech_timeout' => ['sometimes', 'integer', 'min:1', 'max:120'],
            'telephony_provider' => ['sometimes', 'string', 'in:mock,fusionpbx,astpp'],
            'telephony_webhook_secret' => ['sometimes', 'nullable', 'string', 'max:1000'],
            'telephony_public_url' => ['sometimes', 'nullable', 'url', 'max:1000'],
            'phone_number' => ['sometimes', 'nullable', 'string', 'max:64'],
            'fusionpbx_domain' => ['sometimes', 'nullable', 'string', 'max:255'],
            'fusionpbx_base_url' => ['sometimes', 'nullable', 'url', 'max:1000'],
            'fusionpbx_api_token' => ['sometimes', 'nullable', 'string', 'max:1000'],
            'fusionpbx_phone_number' => ['sometimes', 'nullable', 'string', 'max:64'],
            'astpp_account_id' => ['sometimes', 'nullable', 'string', 'max:255'],
            'astpp_base_url' => ['sometimes', 'nullable', 'url', 'max:1000'],
            'astpp_api_token' => ['sometimes', 'nullable', 'string', 'max:1000'],
            'astpp_phone_number' => ['sometimes', 'nullable', 'string', 'max:64'],
        ]);

        if ($validator->fails()) {
            return redirect()->back()->withErrors($validator)->with('error', __('Validation failed'));
        }

        foreach ($validator->validated() as $key => $value) {
            $storedKey = $this->settings->storedKeyFor((string) $key);

            if ($storedKey === null) {
                continue;
            }

            setSetting($storedKey, (string) $value, $this->workspaceId(), false);
        }

        return redirect()->back()->with('success', __('Veyra settings saved successfully.'));
    }

    /**
     * @param  array<string, mixed>  $config
     * @return array<string, mixed>
     */
    private function mask(array $config): array
    {
        $secretKeys = [
            'assistant_api_key',
            'speech_api_key',
            'telephony_webhook_secret',
            'fusionpbx_api_token',
            'astpp_api_token',
        ];

        foreach ($config as $key => $value) {
            if (in_array($key, $secretKeys, true) && $value !== null && $value !== '') {
                $config[$key] = '••••••'.substr((string) $value, -4);
            }
        }

        return $config;
    }

    private function workspaceId(): int
    {
        return (int) creatorId();
    }

    private function canManage(): bool
    {
        return (bool) auth()->user()?->can('manage-veyra-voice-settings');
    }

    private function deniedJson(): JsonResponse
    {
        return response()->json(['error' => __('Permission denied')], 403);
    }
}
