<?php

namespace Workdo\AIAssistant\Providers;

use Illuminate\Support\ServiceProvider;
use Workdo\AIAssistant\Support\AssistantProviderManager;
use Workdo\AIAssistant\Support\SpeechManager;
use Workdo\AIAssistant\Support\TelephonyManager;
use Workdo\AIAssistant\Support\VeyraSettings;

class AIAssistantServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        $routesPath = __DIR__.'/../Routes/web.php';
        if (file_exists($routesPath)) {
            $this->loadRoutesFrom($routesPath);
        }

        $apiRoutesPath = __DIR__.'/../Routes/api.php';
        if (file_exists($apiRoutesPath)) {
            $this->loadRoutesFrom($apiRoutesPath);
        }

        $migrationsPath = __DIR__.'/../Database/Migrations';
        if (is_dir($migrationsPath)) {
            $this->loadMigrationsFrom($migrationsPath);
        }
    }

    public function register(): void
    {
        $this->mergeConfigFrom(__DIR__.'/../Config/veyra.php', 'veyra');

        $this->app->singleton(VeyraSettings::class);
        $this->app->singleton(AssistantProviderManager::class);
        $this->app->singleton(SpeechManager::class);
        $this->app->singleton(TelephonyManager::class);

        $this->app->register(EventServiceProvider::class);
    }
}
