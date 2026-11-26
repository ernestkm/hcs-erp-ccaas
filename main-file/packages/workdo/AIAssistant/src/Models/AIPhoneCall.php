<?php

namespace Workdo\AIAssistant\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AIPhoneCall extends Model
{
    protected $table = 'ai_phone_calls';

    protected $fillable = [
        'conversation_id',
        'workspace_id',
        'provider',
        'call_sid',
        'from_number',
        'to_number',
        'direction',
        'status',
        'metadata',
    ];

    protected $casts = [
        'metadata' => 'array',
    ];

    public function conversation(): BelongsTo
    {
        return $this->belongsTo(AIConversation::class, 'conversation_id');
    }

    public function scopeForWorkspace(Builder $query, ?int $workspaceId): Builder
    {
        return $query->when($workspaceId !== null, fn (Builder $builder) => $builder->where('workspace_id', $workspaceId));
    }

    public function scopeCallSid(Builder $query, ?string $callSid): Builder
    {
        return $query->when($callSid !== null && $callSid !== '', fn (Builder $builder) => $builder->where('call_sid', $callSid));
    }
}
