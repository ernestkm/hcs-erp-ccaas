<?php

namespace Workdo\AIAssistant\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AIMessage extends Model
{
    protected $table = 'ai_messages';

    protected $fillable = [
        'conversation_id',
        'workspace_id',
        'role',
        'content',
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
}
