<?php

use Illuminate\Support\Facades\Route;
use Workdo\AIAssistant\Http\Controllers\VeyraVoiceApiController;
use Workdo\AIAssistant\Http\Controllers\VeyraWebhookController;

Route::prefix('api/voice')->middleware(['api.json'])->group(function () {
    Route::get('/health', [VeyraVoiceApiController::class, 'health'])
        ->name('veyra.voice.api.health');

    Route::post('/stt', [VeyraVoiceApiController::class, 'stt'])
        ->name('veyra.voice.api.stt');

    Route::post('/tts', [VeyraVoiceApiController::class, 'tts'])
        ->name('veyra.voice.api.tts');
});

Route::prefix('api')->middleware(['api.json'])->group(function () {
    Route::prefix('webhooks/veyra/voice')->group(function () {
        Route::post('{provider}/inbound', [VeyraWebhookController::class, 'inbound'])
            ->where('provider', 'mock|fusionpbx|astpp')
            ->name('veyra.voice.inbound');

        Route::post('{provider}/status', [VeyraWebhookController::class, 'status'])
            ->where('provider', 'mock|fusionpbx|astpp')
            ->name('veyra.voice.status');
    });
});
