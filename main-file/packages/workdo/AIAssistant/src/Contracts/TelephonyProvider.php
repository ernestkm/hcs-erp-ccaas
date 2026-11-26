<?php

namespace Workdo\AIAssistant\Contracts;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Workdo\AIAssistant\Data\TelephonyEventData;
use Workdo\AIAssistant\Data\TelephonyResponseData;

interface TelephonyProvider
{
    public function name(): string;

    public function verifyWebhook(Request $request): bool;

    public function parseInbound(Request $request): TelephonyEventData;

    public function parseStatus(Request $request): TelephonyEventData;

    public function render(TelephonyEventData $event, TelephonyResponseData $response): Response|JsonResponse;
}
