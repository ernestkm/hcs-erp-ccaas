<?php

namespace Workdo\AIAssistant\Support;

use Illuminate\Http\Request;
use RuntimeException;
use Workdo\AIAssistant\Contracts\TelephonyProvider;
use Workdo\AIAssistant\Providers\Telephony\ASTPPTelephonyProvider;
use Workdo\AIAssistant\Providers\Telephony\FusionPBXTelephonyProvider;
use Workdo\AIAssistant\Providers\Telephony\MockTelephonyProvider;

final class TelephonyManager
{
    public function __construct(private readonly VeyraSettings $settings) {}

    public function driver(?string $provider = null, ?int $workspaceId = null): TelephonyProvider
    {
        $config = $this->settings->resolve($workspaceId);
        $provider = strtolower((string) ($provider ?: ($config['telephony_provider'] ?? 'mock')));

        return match ($provider) {
            'mock' => new MockTelephonyProvider($config),
            'fusionpbx' => new FusionPBXTelephonyProvider($config),
            'astpp' => new ASTPPTelephonyProvider($config),
            default => throw new RuntimeException("Unsupported Veyra telephony provider [{$provider}]."),
        };
    }

    public function defaultDriver(?int $workspaceId = null): TelephonyProvider
    {
        return $this->driver(null, $workspaceId);
    }

    public function workspaceForNumber(?string $number): ?int
    {
        return $this->settings->workspaceForNumber($number);
    }

    public function inferWorkspace(Request $request): ?int
    {
        foreach (['To', 'to', 'Called', 'called_number', 'destination_number', 'Destination-Number', 'DNIS'] as $key) {
            $number = $request->input($key);

            if (is_string($number)) {
                $workspace = $this->workspaceForNumber($number);

                if ($workspace !== null) {
                    return $workspace;
                }
            }
        }

        foreach (['workspace_id', 'workspaceId', 'account_id', 'customer_id'] as $key) {
            $explicit = $request->input($key);

            if (is_numeric($explicit)) {
                return (int) $explicit;
            }
        }

        return null;
    }
}
