<?php

namespace App\Models;

use App\Enums\ProjectState;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class StateHistory extends Model
{
    use HasFactory;

    protected $fillable = [
        'project_id',
        'operator_id',
        'from_state',
        'to_state',
        'time_spent_minutes',
        'context_payload',
    ];

    protected function casts(): array
    {
        return [
            'from_state'         => ProjectState::class,
            'to_state'           => ProjectState::class,
            'time_spent_minutes' => 'integer',
            'context_payload'    => 'array',
        ];
    }

    // ── Relationships ────────────────────────────────────────────────────────

    public function project(): BelongsTo
    {
        return $this->belongsTo(Project::class);
    }

    public function operator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'operator_id');
    }
}
