<?php

namespace Workdo\AIAssistant\Providers\Telephony;

final class ASTPPTelephonyProvider extends AbstractSelfHostedTelephonyProvider
{
    public function name(): string
    {
        return 'astpp';
    }

    /**
     * @return array<int, string>
     */
    protected function callSidKeys(): array
    {
        return ['unique_id', 'Unique-ID', 'uuid', 'call_sid', 'CallSid', ...parent::callSidKeys()];
    }

    /**
     * @return array<int, string>
     */
    protected function workspaceKeys(): array
    {
        return ['account_id', 'customer_id', 'reseller_id', ...parent::workspaceKeys()];
    }

    /**
     * @return array<int, string>
     */
    protected function statusKeys(): array
    {
        return ['hangup_cause', 'Hangup-Cause', 'Disposition', ...parent::statusKeys()];
    }
}
