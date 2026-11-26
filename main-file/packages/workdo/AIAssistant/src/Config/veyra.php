<?php

return [
    'assistant' => [
        'provider' => env('VEYRA_ASSISTANT_PROVIDER', 'mock'),
        'model' => env('VEYRA_ASSISTANT_MODEL', 'veyra-ops-1'),
        'api_key' => env('VEYRA_ASSISTANT_API_KEY'),
        'base_url' => env('VEYRA_ASSISTANT_BASE_URL', 'https://api.openai.com/v1'),
        'timeout' => (int) env('VEYRA_ASSISTANT_TIMEOUT', 15),
        'system_prompt' => env(
            'VEYRA_ASSISTANT_SYSTEM_PROMPT',
            'You are Veyra, a concise operations assistant embedded in an ERP system. Answer with direct, actionable operational guidance. Never invent records, totals, or policy.'
        ),
    ],

    'voice' => [
        'api_key' => env('VEYRA_VOICE_API_KEY'),
        'speech' => [
            'provider' => env('VEYRA_SPEECH_PROVIDER', 'mock'),
            'api_key' => env('VEYRA_SPEECH_API_KEY'),
            'base_url' => env('VEYRA_SPEECH_BASE_URL', 'https://api.openai.com/v1'),
            'stt_model' => env('VEYRA_SPEECH_STT_MODEL', 'whisper-1'),
            'tts_model' => env('VEYRA_SPEECH_TTS_MODEL', 'gpt-4o-mini-tts'),
            'voice' => env('VEYRA_SPEECH_VOICE', 'alloy'),
            'output_format' => env('VEYRA_SPEECH_OUTPUT_FORMAT', 'mp3'),
            'timeout' => (int) env('VEYRA_SPEECH_TIMEOUT', 30),
        ],
    ],

    'telephony' => [
        'provider' => env('VEYRA_TELEPHONY_PROVIDER', 'mock'),
        'webhook_secret' => env('VEYRA_TELEPHONY_WEBHOOK_SECRET'),
        'public_url' => env('VEYRA_WEBHOOK_PUBLIC_URL'),
        'phone_number' => env('VEYRA_PHONE_NUMBER'),
        'fusionpbx' => [
            'domain' => env('FUSIONPBX_DOMAIN'),
            'base_url' => env('FUSIONPBX_BASE_URL'),
            'api_token' => env('FUSIONPBX_API_TOKEN'),
            'phone_number' => env('FUSIONPBX_PHONE_NUMBER'),
        ],
        'astpp' => [
            'account_id' => env('ASTPP_ACCOUNT_ID'),
            'base_url' => env('ASTPP_BASE_URL'),
            'api_token' => env('ASTPP_API_TOKEN'),
            'phone_number' => env('ASTPP_PHONE_NUMBER'),
        ],
    ],
];
