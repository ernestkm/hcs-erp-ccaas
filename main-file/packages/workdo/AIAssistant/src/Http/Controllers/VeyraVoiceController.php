<?php

namespace Workdo\AIAssistant\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Workdo\AIAssistant\Data\TelephonyEventData;
use Workdo\AIAssistant\Models\AIPhoneCall;
use Workdo\AIAssistant\Services\ConversationService;
use Workdo\AIAssistant\Support\TelephonyManager;
use Workdo\AIAssistant\Support\VeyraSettings;

final class VeyraVoiceController extends Controller
{
    public function __construct(
        private readonly ConversationService $conversations,
        private readonly TelephonyManager $telephony,
        private readonly VeyraSettings $settings,
    ) {}

    public function index(): Response|RedirectResponse
    {
        if (! $this->canUse()) {
            return $this->denied();
        }

        return Inertia::render('AIAssistant/Voice/Index', $this->voiceProps());
    }

    public function simulate(Request $request): Response|RedirectResponse
    {
        if (! $this->canUse()) {
            return $this->denied();
        }

        $validated = $request->validate([
            'speech' => ['required', 'string', 'max:2000'],
            'from' => ['nullable', 'string', 'max:64'],
            'to' => ['nullable', 'string', 'max:64'],
        ]);

        $event = new TelephonyEventData(
            provider: 'mock',
            type: 'inbound',
            callSid: 'sim-'.strtolower(bin2hex(random_bytes(6))),
            from: $validated['from'] ?? '+10000000000',
            to: $validated['to'] ?? '+10000000001',
            speech: (string) $validated['speech'],
            status: 'in-progress',
            workspaceId: $this->workspaceId(),
            payload: $validated,
        );

        $reply = $this->conversations->handleVoiceTurn($event, $this->workspaceId());

        return Inertia::render('AIAssistant/Voice/Index', array_merge($this->voiceProps(), [
            'reply' => [
                'content' => $reply->content,
                'provider' => $reply->provider,
                'model' => $reply->model,
            ],
        ]));
    }

    /**
     * @return array<string, mixed>
     */
    private function voiceProps(): array
    {
        $config = $this->settings->resolve($this->workspaceId());
        $publicUrl = (string) ($config['telephony_public_url'] ?? '');
        $webhooks = [];

        foreach (['mock', 'fusionpbx', 'astpp'] as $provider) {
            $webhooks[$provider] = [
                'inbound' => $publicUrl ? rtrim($publicUrl, '/')."/api/webhooks/veyra/voice/{$provider}/inbound" : '',
                'status' => $publicUrl ? rtrim($publicUrl, '/')."/api/webhooks/veyra/voice/{$provider}/status" : '',
            ];
        }

        return [
            'telephonyProvider' => $config['telephony_provider'],
            'mockEnabled' => $config['telephony_provider'] === 'mock',
            'webhooks' => $webhooks,
            'recentCalls' => AIPhoneCall::query()
                ->forWorkspace($this->workspaceId())
                ->latest()
                ->limit(10)
                ->get(),
        ];
    }

    private function workspaceId(): int
    {
        return (int) creatorId();
    }

    private function canUse(): bool
    {
        return (bool) auth()->user()?->can('use-veyra-assistant');
    }

    private function denied(): RedirectResponse
    {
        return redirect()->route('dashboard')->with('error', __('Permission denied'));
    }
}
