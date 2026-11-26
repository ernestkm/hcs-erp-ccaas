<?php

namespace Workdo\AIAssistant\Contracts;

use Workdo\AIAssistant\Data\AssistantReplyData;
use Workdo\AIAssistant\Data\AssistantRequestData;

interface AssistantProvider
{
    public function name(): string;

    public function reply(AssistantRequestData $request): AssistantReplyData;
}
