<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Project;
use Illuminate\Http\JsonResponse;

class StateHistoryController extends Controller
{
    /**
     * GET /api/v1/projects/{id}/histories
     * Return full handover log (state timeline) for a project.
     */
    public function index(Project $project): JsonResponse
    {
        $histories = $project->stateHistories()
            ->with('operator')
            ->get()
            ->map(fn ($h) => [
                'id'                 => $h->id,
                'from_state'         => $h->from_state->value,
                'from_state_label'   => $h->from_state->label(),
                'to_state'           => $h->to_state->value,
                'to_state_label'     => $h->to_state->label(),
                'time_spent_minutes' => $h->time_spent_minutes,
                'context_payload'    => $h->context_payload,
                'operator'           => $h->operator?->only(['id', 'name']),
                'submitted_at'       => $h->created_at->toISOString(),
            ]);

        return response()->json(['data' => $histories]);
    }
}
