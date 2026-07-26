<?php

namespace App\Models;

use App\Enums\ProjectState;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Project extends Model
{
    use HasFactory;

    protected $fillable = [
        'project_id',
        'title',
        'description',
        'state',
        'claimed_by',
        'claimed_at',
        'created_by',
    ];

    protected function casts(): array
    {
        return [
            'state'      => ProjectState::class,
            'claimed_at' => 'datetime',
        ];
    }

    // ── Relationships ────────────────────────────────────────────────────────

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function claimedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'claimed_by');
    }

    public function stateHistories(): HasMany
    {
        return $this->hasMany(StateHistory::class)->orderBy('created_at', 'desc');
    }

    public function latestHistory(): HasMany
    {
        return $this->hasMany(StateHistory::class)->latest()->limit(1);
    }

    // ── State Machine ────────────────────────────────────────────────────────

    public function isClaimed(): bool
    {
        return $this->claimed_by !== null;
    }

    public function isClaimedBy(int $userId): bool
    {
        return $this->claimed_by === $userId;
    }

    public function canTransitionTo(ProjectState $targetState): bool
    {
        return in_array($targetState, $this->state->allowedTransitions(), true);
    }
}
