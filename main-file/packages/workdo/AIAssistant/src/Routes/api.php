<?php

use Illuminate\Support\Facades\Route;
use Workdo\AIAssistant\Http\Controllers\VeyraWebhookController;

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
