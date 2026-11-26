<?php

use Illuminate\Support\Facades\Route;
use Workdo\AIAssistant\Http\Controllers\AIAssistantSettingsController;
use Workdo\AIAssistant\Http\Controllers\AIConversationController;
use Workdo\AIAssistant\Http\Controllers\AIGeneratorController;
use Workdo\AIAssistant\Http\Controllers\VeyraSettingsController;
use Workdo\AIAssistant\Http\Controllers\VeyraVoiceController;

Route::middleware(['web', 'auth', 'verified', 'PlanModuleCheck:AIAssistant'])->group(function () {
    Route::prefix('ai-assistant')->name('ai-assistant.')->group(function () {
        Route::get('/settings', [AIAssistantSettingsController::class, 'index'])->name('settings.index');
        Route::post('/settings', [AIAssistantSettingsController::class, 'store'])->name('settings.store');
        Route::post('/generate', [AIGeneratorController::class, 'generate'])->name('generate');

        Route::get('/conversations', [AIConversationController::class, 'index'])->name('conversations.index');
        Route::post('/conversations', [AIConversationController::class, 'store'])->name('conversations.store');
        Route::get('/conversations/{conversation}', [AIConversationController::class, 'show'])
            ->whereNumber('conversation')
            ->name('conversations.show');
        Route::delete('/conversations/{conversation}', [AIConversationController::class, 'destroy'])
            ->whereNumber('conversation')
            ->name('conversations.destroy');
        Route::post('/conversations/{conversation}/messages', [AIConversationController::class, 'storeMessage'])
            ->whereNumber('conversation')
            ->name('messages.store');

        Route::get('/voice', [VeyraVoiceController::class, 'index'])->name('voice.index');
        Route::post('/voice/simulate', [VeyraVoiceController::class, 'simulate'])->name('voice.simulate');

        Route::get('/settings/veyra', [VeyraSettingsController::class, 'index'])->name('settings.veyra.index');
        Route::post('/settings/veyra', [VeyraSettingsController::class, 'store'])->name('settings.veyra.store');
    });
});
