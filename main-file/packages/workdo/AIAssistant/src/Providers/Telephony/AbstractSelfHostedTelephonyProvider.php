<?php

namespace Workdo\AIAssistant\Providers\Telephony;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Workdo\AIAssistant\Contracts\TelephonyProvider;
use Workdo\AIAssistant\Data\TelephonyEventData;
use Workdo\AIAssistant\Data\TelephonyResponseData;

abstract class AbstractSelfHostedTelephonyProvider implements TelephonyProvider
{
    private const SIGNATURE_TOLERANCE_SECONDS = 300;

    private const NESTED_PAYLOAD_KEYS = ['variables', 'data', 'payload', 'event', 'params'];

    /**
     * @param  array<string, mixed>  $config
     */
    public function __construct(protected readonly array $config = []) {}

    abstract public function name(): string;

    public function verifyWebhook(Request $request): bool
    {
        $secret = (string) ($this->config['telephony_webhook_secret'] ?? '');

        if ($secret === '') {
            return false;
        }

        $sharedToken = (string) ($request->header('X-Veyra-Webhook-Token') ?? $request->header('X-Veyra-Token') ?? '');

        if ($sharedToken !== '' && hash_equals($secret, $sharedToken)) {
            return true;
        }

        $timestamp = (string) ($request->header('X-Veyra-Timestamp') ?? '');
        $signature = (string) ($request->header('X-Veyra-Signature') ?? $request->header('X-Signature') ?? '');

        if ($timestamp === '' || $signature === '' || ! ctype_digit($timestamp)) {
            return false;
        }

        if (abs(time() - (int) $timestamp) > self::SIGNATURE_TOLERANCE_SECONDS) {
            return false;
        }

        $signature = preg_replace('/^sha256=/i', '', $signature) ?? '';
        $expected = hash_hmac('sha256', $timestamp.'.'.$request->getContent(), $secret);

        return hash_equals($expected, $signature);
    }

    public function parseInbound(Request $request): TelephonyEventData
    {
        return $this->event($request, 'inbound');
    }

    public function parseStatus(Request $request): TelephonyEventData
    {
        return $this->event($request, 'status');
    }

    public function render(TelephonyEventData $event, TelephonyResponseData $response): Response|JsonResponse
    {
        return response()->json([
            'action' => $response->endCall ? 'hangup' : 'speak',
            'message' => $response->message,
            'say' => $response->message,
            'end_call' => $response->endCall,
            'provider' => $this->name(),
            'call_sid' => $event->callSid,
            'metadata' => $response->metadata,
        ]);
    }

    /**
     * @return array<int, string>
     */
    protected function callSidKeys(): array
    {
        return ['call_sid', 'CallSid', 'Call-SID', 'uuid', 'UUID', 'call_uuid', 'CallUUID', 'Unique-ID', 'unique_id'];
    }

    /**
     * @return array<int, string>
     */
    protected function fromKeys(): array
    {
        return ['from', 'From', 'caller_id_number', 'Caller-ID-Number', 'CallerIDNumber', 'ANI', 'cli', 'source'];
    }

    /**
     * @return array<int, string>
     */
    protected function toKeys(): array
    {
        return ['to', 'To', 'destination_number', 'Destination-Number', 'called_number', 'dialed_number', 'DNIS'];
    }

    /**
     * @return array<int, string>
     */
    protected function speechKeys(): array
    {
        return ['speech', 'SpeechResult', 'Speech-Result', 'speech_result', 'asr_text', 'recognition_text', 'transcription', 'digits', 'Digits'];
    }

    /**
     * @return array<int, string>
     */
    protected function statusKeys(): array
    {
        return ['status', 'call_status', 'CallStatus', 'channel_state', 'hangup_cause', 'Hangup-Cause', 'Disposition'];
    }

    /**
     * @return array<int, string>
     */
    protected function workspaceKeys(): array
    {
        return ['workspace_id', 'workspaceId', 'account_id', 'customer_id', 'reseller_id', 'domain_uuid'];
    }

    private function event(Request $request, string $type): TelephonyEventData
    {
        return new TelephonyEventData(
            provider: $this->name(),
            type: $type,
            callSid: $this->stringInput($request, $this->callSidKeys()),
            from: $this->stringInput($request, $this->fromKeys()),
            to: $this->stringInput($request, $this->toKeys()),
            speech: $type === 'inbound' ? $this->stringInput($request, $this->speechKeys()) : null,
            status: $this->stringInput($request, $this->statusKeys()) ?: ($type === 'inbound' ? 'in-progress' : null),
            workspaceId: $this->intInput($request, $this->workspaceKeys()),
            payload: $request->all(),
        );
    }

    /**
     * @param  array<int, string>  $keys
     */
    private function stringInput(Request $request, array $keys): ?string
    {
        foreach ($keys as $key) {
            $value = $this->input($request, $key);

            if (is_string($value) && $value !== '') {
                return $value;
            }

            if (is_int($value) || is_float($value)) {
                return (string) $value;
            }
        }

        return null;
    }

    /**
     * @param  array<int, string>  $keys
     */
    private function intInput(Request $request, array $keys): ?int
    {
        foreach ($keys as $key) {
            $value = $this->input($request, $key);

            if (is_numeric($value)) {
                return (int) $value;
            }
        }

        return null;
    }

    private function input(Request $request, string $key): mixed
    {
        $value = $request->input($key);

        if ($value !== null) {
            return $value;
        }

        foreach (self::NESTED_PAYLOAD_KEYS as $container) {
            $nested = $request->input($container);

            if (is_array($nested) && array_key_exists($key, $nested)) {
                return $nested[$key];
            }
        }

        return null;
    }
}
