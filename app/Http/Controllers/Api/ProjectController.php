<?php

namespace App\Http\Controllers\Api;

use App\Enums\ProjectState;
use App\Http\Controllers\Controller;
use App\Models\Project;
use App\Models\StateHistory;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ProjectController extends Controller
{
    /**
     * GET /api/v1/projects
     * List all projects with their latest context payload.
     */
    public function index(Request $request): JsonResponse
    {
        $projects = Project::with(['creator', 'claimedBy', 'stateHistories' => fn ($q) => $q->limit(1)])
            ->latest()
            ->get()
            ->map(fn (Project $p) => $this->projectPayload($p));

        return response()->json(['data' => $projects]);
    }

    /**
     * POST /api/v1/projects
     * Create a new video project.
     */
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'project_id'  => 'required|string|max:100|unique:projects,project_id',
            'title'       => 'required|string|max:255',
            'description' => 'nullable|string',
        ]);

        $project = Project::create([
            ...$data,
            'state'      => ProjectState::DRAFT,
            'created_by' => auth()->id(),
        ]);

        return response()->json(['data' => $this->projectPayload($project)], 201);
    }

    /**
     * GET /api/v1/projects/{id}
     * Project detail with latest shift context.
     */
    public function show(Project $project): JsonResponse
    {
        $project->load(['creator', 'claimedBy', 'stateHistories.operator']);

        return response()->json(['data' => $this->projectPayload($project, full: true)]);
    }

    /**
     * POST /api/v1/projects/{id}/claim
     * Claim a shift — locks the project to the current operator.
     */
    public function claim(Project $project): JsonResponse
    {
        if ($project->isClaimed()) {
            return response()->json([
                'message' => 'Project is already claimed by another operator.',
            ], 409);
        }

        if ($project->state->isTerminal()) {
            return response()->json([
                'message' => 'Project is already published. No further shifts available.',
            ], 422);
        }

        $project->update([
            'claimed_by' => auth()->id(),
            'claimed_at' => now(),
        ]);

        return response()->json(['data' => $this->projectPayload($project)]);
    }

    /**
     * POST /api/v1/projects/{id}/shift-submit
     * Submit shift: save Context Payload and advance state.
     */
    public function shiftSubmit(Request $request, Project $project): JsonResponse
    {
        if (! $project->isClaimedBy(auth()->id())) {
            return response()->json([
                'message' => 'You have not claimed this project.',
            ], 403);
        }

        $nextState = $project->state->next();

        if (! $nextState) {
            return response()->json([
                'message' => 'Project is at terminal state and cannot advance further.',
            ], 422);
        }

        $data = $request->validate([
            'time_spent_minutes'          => 'required|integer|min:1',
            'context_payload.work_done'   => 'required|string',
            'context_payload.output_url'  => 'nullable|url',
            'context_payload.notes_for_next' => 'nullable|string',
        ]);

        DB::transaction(function () use ($project, $nextState, $data, $request) {
            StateHistory::create([
                'project_id'         => $project->id,
                'operator_id'        => auth()->id(),
                'from_state'         => $project->state,
                'to_state'           => $nextState,
                'time_spent_minutes' => $data['time_spent_minutes'],
                'context_payload'    => $request->input('context_payload'),
            ]);

            $project->update([
                'state'      => $nextState,
                'claimed_by' => null,
                'claimed_at' => null,
            ]);
        });

        $project->refresh()->load(['creator', 'claimedBy', 'stateHistories.operator']);

        return response()->json(['data' => $this->projectPayload($project, full: true)]);
    }

    // ── Helpers ──────────────────────────────────────────────────────────────

    private function projectPayload(Project $project, bool $full = false): array
    {
        $latestHistory = $project->stateHistories->first();

        $payload = [
            'id'               => $project->id,
            'project_id'       => $project->project_id,
            'title'            => $project->title,
            'description'      => $project->description,
            'state'            => $project->state->value,
            'state_label'      => $project->state->label(),
            'is_claimed'       => $project->isClaimed(),
            'claimed_by'       => $project->claimedBy?->only(['id', 'name']),
            'claimed_at'       => $project->claimed_at?->toISOString(),
            'created_by'       => $project->creator?->only(['id', 'name']),
            'latest_context'   => $latestHistory?->context_payload,
            'created_at'       => $project->created_at->toISOString(),
            'updated_at'       => $project->updated_at->toISOString(),
        ];

        if ($full) {
            $payload['histories'] = $project->stateHistories->map(fn (StateHistory $h) => [
                'id'                 => $h->id,
                'from_state'         => $h->from_state->value,
                'from_state_label'   => $h->from_state->label(),
                'to_state'           => $h->to_state->value,
                'to_state_label'     => $h->to_state->label(),
                'time_spent_minutes' => $h->time_spent_minutes,
                'context_payload'    => $h->context_payload,
                'operator'           => $h->operator?->only(['id', 'name']),
                'submitted_at'       => $h->created_at->toISOString(),
            ])->values();
        }

        return $payload;
    }
}
