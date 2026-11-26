<?php

namespace Tests\Feature\Veyra;

use Illuminate\Http\Request;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;
use Workdo\AIAssistant\Providers\Telephony\ASTPPTelephonyProvider;
use Workdo\AIAssistant\Providers\Telephony\FusionPBXTelephonyProvider;

class SelfHostedTelephonySignatureTest extends TestCase
{
    #[DataProvider('providerCases')]
    public function test_it_accepts_a_fresh_signed_request(string $providerClass): void
    {
        $secret = 'self-hosted-test-secret';
        $body = json_encode(['call_sid' => 'call-1', 'to' => '+15550000002']);
        $timestamp = (string) time();
        $signature = hash_hmac('sha256', $timestamp.'.'.$body, $secret);

        $request = Request::create(
            '/api/webhooks/veyra/voice/inbound',
            'POST',
            [],
            [],
            [],
            [
                'CONTENT_TYPE' => 'application/json',
                'HTTP_X_VEYRA_TIMESTAMP' => $timestamp,
                'HTTP_X_VEYRA_SIGNATURE' => 'sha256='.$signature,
            ],
            $body
        );

        $this->assertTrue((new $providerClass(['telephony_webhook_secret' => $secret]))->verifyWebhook($request));
    }

    #[DataProvider('providerCases')]
    public function test_it_rejects_missing_stale_or_wrong_signatures(string $providerClass): void
    {
        $secret = 'self-hosted-test-secret';
        $provider = new $providerClass(['telephony_webhook_secret' => $secret]);
        $body = '{"call_sid":"call-1"}';

        $unsigned = Request::create('/hook', 'POST', [], [], [], [], $body);
        $this->assertFalse($provider->verifyWebhook($unsigned));

        $staleTimestamp = (string) (time() - 400);
        $stale = Request::create('/hook', 'POST', [], [], [], [
            'HTTP_X_VEYRA_TIMESTAMP' => $staleTimestamp,
            'HTTP_X_VEYRA_SIGNATURE' => hash_hmac('sha256', $staleTimestamp.'.'.$body, $secret),
        ], $body);
        $this->assertFalse($provider->verifyWebhook($stale));

        $now = (string) time();
        $wrong = Request::create('/hook', 'POST', [], [], [], [
            'HTTP_X_VEYRA_TIMESTAMP' => $now,
            'HTTP_X_VEYRA_SIGNATURE' => hash_hmac('sha256', $now.'.'.$body, 'wrong-secret'),
        ], $body);
        $this->assertFalse($provider->verifyWebhook($wrong));
    }

    #[DataProvider('providerCases')]
    public function test_it_accepts_a_shared_token_for_simple_curl_bridges(string $providerClass): void
    {
        $request = Request::create('/hook', 'POST', [], [], [], [
            'HTTP_X_VEYRA_WEBHOOK_TOKEN' => 'bridge-token',
        ], '{}');

        $this->assertTrue(
            (new $providerClass(['telephony_webhook_secret' => 'bridge-token']))->verifyWebhook($request)
        );
    }

    /**
     * @return array<string, array{class-string}>
     */
    public static function providerCases(): array
    {
        return [
            'fusionpbx' => [FusionPBXTelephonyProvider::class],
            'astpp' => [ASTPPTelephonyProvider::class],
        ];
    }
}
