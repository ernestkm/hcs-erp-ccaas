<?php

namespace Workdo\AIAssistant\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class AIConversation extends Model
{
    use SoftDeletes;

    protected $table = 'ai_conversations';

    protected $fillable = [
        'workspace_id',
        'user_id',
        'title',
        'channel',
        'provider',
        'model',
        'status',
        'metadata',
    ];

    protected $casts = [
        'metadata' => 'array',
    ];

    public function messages(): HasMany
    {
        return $this->hasMany(AIMessage::class, 'conversation_id');
    }

    public function phoneCalls(): HasMany
    {
        return $this->hasMany(AIPhoneCall::class, 'conversation_id');
    }

    public function scopeForWorkspace(Builder $query, ?int $workspaceId): Builder
    {
        return $query->when($workspaceId !== null, fn (Builder $builder) => $builder->where('workspace_id', $workspaceId));
    }

    public function scopeForUser(Builder $query, ?int $userId): Builder
    {
        return $query->when($userId !== null, fn (Builder $builder) => $builder->where('user_id', $userId));
    }
}
