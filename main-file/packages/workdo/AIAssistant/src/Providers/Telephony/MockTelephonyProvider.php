<?php

namespace Workdo\AIAssistant\Providers\Telephony;

use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Str;
use Workdo\AIAssistant\Contracts\TelephonyProvider;
use Workdo\AIAssistant\Data\TelephonyEventData;
use Workdo\AIAssistant\Data\TelephonyResponseData;

final class MockTelephonyProvider implements TelephonyProvider
{
    /**
     * @param  array<string, mixed>  $config
     */
    public function __construct(private readonly array $config = []) {}

    public function name(): string
    {
        return 'mock';
    }

    public function verifyWebhook(Request $request): bool
    {
        $secret = (string) ($this->config['telephony_webhook_secret'] ?? '');

        if ($secret === '') {
            return true;
        }

        return hash_equals($secret, (string) $request->header('X-Veyra-Webhook-Token', ''));
    }

    public function parseInbound(Request $request): TelephonyEventData
    {
        return new TelephonyEventData(
            provider: $this->name(),
            type: 'inbound',
            callSid: $this->stringInput($request, 'call_sid', 'CallSid') ?: 'mock-'.Str::lower(Str::random(12)),
            from: $this->stringInput($request, 'from', 'From'),
            to: $this->stringInput($request, 'to', 'To', 'Called'),
            speech: $this->stringInput($request, 'speech', 'SpeechResult', 'Body'),
            status: $this->stringInput($request, 'status', 'CallStatus') ?: 'in-progress',
            workspaceId: $this->intInput($request, 'workspace_id', 'workspaceId'),
            payload: $request->all(),
        );
    }

    public function parseStatus(Request $request): TelephonyEventData
    {
        return new TelephonyEventData(
            provider: $this->name(),
            type: 'status',
            callSid: $this->stringInput($request, 'call_sid', 'CallSid'),
            from: $this->stringInput($request, 'from', 'From'),
            to: $this->stringInput($request, 'to', 'To', 'Called'),
            status: $this->stringInput($request, 'status', 'CallStatus'),
            workspaceId: $this->intInput($request, 'workspace_id', 'workspaceId'),
            payload: $request->all(),
        );
    }

    public function render(TelephonyEventData $event, TelephonyResponseData $response): Response
    {
        return $this->twiml($response);
    }

    protected function twiml(TelephonyResponseData $response): Response
    {
        $say = htmlspecialchars($response->message, ENT_XML1 | ENT_QUOTES, 'UTF-8');
        $xml = '<Response><Say voice="Polly.Amy">'.$say.'</Say>';

        if ($response->endCall) {
            $xml .= '<Hangup/>';
        }

        $xml .= '</Response>';

        return response($xml, 200)->header('Content-Type', 'application/xml');
    }

    private function stringInput(Request $request, string ...$keys): ?string
    {
        foreach ($keys as $key) {
            $value = $request->input($key);

            if (is_string($value) && $value !== '') {
                return $value;
            }
        }

        return null;
    }

    private function intInput(Request $request, string ...$keys): ?int
    {
        foreach ($keys as $key) {
            $value = $request->input($key);

            if (is_numeric($value)) {
                return (int) $value;
            }
        }

        return null;
    }
}
