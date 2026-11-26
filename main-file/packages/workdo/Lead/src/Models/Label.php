<?php

namespace Workdo\Lead\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Workdo\Lead\Models\Pipeline;

class Label extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'color',
        'pipeline_id',
        'creator_id',
        'created_by',
    ];

    protected function casts(): array
    {
        return [
            'pipeline_id' => 'integer',
        ];
    }

    public function pipeline()
    {
        return $this->belongsTo(Pipeline::class);
    }
}