<?php

namespace Workdo\AIAssistant\Providers\Telephony;

final class FusionPBXTelephonyProvider extends AbstractSelfHostedTelephonyProvider
{
    public function name(): string
    {
        return 'fusionpbx';
    }

    /**
     * @return array<int, string>
     */
    protected function callSidKeys(): array
    {
        return ['uuid', 'UUID', 'call_uuid', 'CallUUID', 'Unique-ID', 'unique_id', ...parent::callSidKeys()];
    }

    /**
     * @return array<int, string>
     */
    protected function workspaceKeys(): array
    {
        return ['domain_uuid', 'Domain-UUID', ...parent::workspaceKeys()];
    }

    /**
     * @return array<int, string>
     */
    protected function statusKeys(): array
    {
        return ['channel_state', 'Channel-State', 'Hangup-Cause', ...parent::statusKeys()];
    }
}
