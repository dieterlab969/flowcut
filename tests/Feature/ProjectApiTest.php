<?php

namespace Tests\Feature;

use App\Enums\ProjectState;
use App\Models\Project;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;
use Tymon\JWTAuth\Facades\JWTAuth;

class ProjectApiTest extends TestCase
{
    use RefreshDatabase;

    private function authHeader(User $user): array
    {
        $token = JWTAuth::fromUser($user);
        return ['Authorization' => "Bearer $token"];
    }

    public function test_unauthenticated_request_is_rejected(): void
    {
        $this->getJson('/api/v1/projects')->assertStatus(401);
    }

    public function test_authenticated_user_can_list_projects(): void
    {
        $user = User::factory()->create();
        $this->getJson('/api/v1/projects', $this->authHeader($user))->assertOk();
    }

    public function test_user_can_create_project(): void
    {
        $user = User::factory()->create();

        $this->postJson('/api/v1/projects', [
            'project_id'  => 'VID_TEST_001',
            'title'       => 'Test Video',
            'description' => 'A test project',
        ], $this->authHeader($user))
            ->assertCreated()
            ->assertJsonPath('data.state', ProjectState::DRAFT->value);
    }

    public function test_user_can_claim_project(): void
    {
        $user    = User::factory()->create();
        $project = Project::factory()->create(['state' => ProjectState::DRAFT]);

        $this->postJson("/api/v1/projects/{$project->id}/claim", [], $this->authHeader($user))
            ->assertOk()
            ->assertJsonPath('data.is_claimed', true);
    }

    public function test_second_claim_returns_conflict(): void
    {
        $user1   = User::factory()->create();
        $user2   = User::factory()->create();
        $project = Project::factory()->create([
            'state'      => ProjectState::DRAFT,
            'claimed_by' => $user1->id,
            'claimed_at' => now(),
        ]);

        $this->postJson("/api/v1/projects/{$project->id}/claim", [], $this->authHeader($user2))
            ->assertStatus(409);
    }

    public function test_shift_submit_advances_state(): void
    {
        $user    = User::factory()->create();
        $project = Project::factory()->create([
            'state'      => ProjectState::DRAFT,
            'claimed_by' => $user->id,
            'claimed_at' => now(),
            'created_by' => $user->id,
        ]);

        $this->postJson("/api/v1/projects/{$project->id}/shift-submit", [
            'time_spent_minutes'          => 60,
            'context_payload' => [
                'work_done'      => 'Finished the script.',
                'output_url'     => 'https://example.com',
                'notes_for_next' => 'Start from prompt 1.',
            ],
        ], $this->authHeader($user))
            ->assertOk()
            ->assertJsonPath('data.state', ProjectState::SCRIPT_READY->value);
    }
}
