<?php

namespace Workdo\AIAssistant\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use RuntimeException;
use Workdo\AIAssistant\Data\TelephonyResponseData;
use Workdo\AIAssistant\Services\ConversationService;
use Workdo\AIAssistant\Support\TelephonyManager;

final class VeyraWebhookController extends Controller
{
    public function __construct(
        private readonly TelephonyManager $telephony,
        private readonly ConversationService $conversations,
    ) {}

    public function inbound(string $provider, Request $request): Response|JsonResponse
    {
        $workspaceId = $this->telephony->inferWorkspace($request);

        if ($workspaceId === null) {
            return $this->error('Workspace could not be resolved from the inbound payload.', 422);
        }

        try {
            $adapter = $this->telephony->driver($provider, $workspaceId);
        } catch (RuntimeException $exception) {
            return $this->error($exception->getMessage(), 404);
        }

        if (! $adapter->verifyWebhook($request)) {
            return $this->error('Invalid webhook signature.', 401);
        }

        $event = $adapter->parseInbound($request);
        $reply = $this->conversations->handleVoiceTurn($event, $workspaceId);

        return $adapter->render($event, new TelephonyResponseData(
            message: $reply->content,
            endCall: false,
            metadata: ['provider' => $reply->provider, 'model' => $reply->model],
        ));
    }

    public function status(string $provider, Request $request): Response|JsonResponse
    {
        $workspaceId = $this->telephony->inferWorkspace($request);

        if ($workspaceId === null) {
            return $this->error('Workspace could not be resolved from the status payload.', 422);
        }

        try {
            $adapter = $this->telephony->driver($provider, $workspaceId);
        } catch (RuntimeException $exception) {
            return $this->error($exception->getMessage(), 404);
        }

        if (! $adapter->verifyWebhook($request)) {
            return $this->error('Invalid webhook signature.', 401);
        }

        $this->conversations->recordStatus($adapter->parseStatus($request), $workspaceId);

        return response('', 204);
    }

    private function error(string $message, int $status): JsonResponse
    {
        return response()->json(['error' => $message], $status);
    }
}
