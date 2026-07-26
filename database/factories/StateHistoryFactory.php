<?php

namespace Database\Factories;

use App\Enums\ProjectState;
use App\Models\Project;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class StateHistoryFactory extends Factory
{
    public function definition(): array
    {
        return [
            'project_id'         => Project::factory(),
            'operator_id'        => User::factory(),
            'from_state'         => ProjectState::DRAFT,
            'to_state'           => ProjectState::SCRIPT_READY,
            'time_spent_minutes' => fake()->numberBetween(30, 120),
            'context_payload'    => [
                'work_done'      => fake()->sentence(),
                'output_url'     => fake()->optional()->url(),
                'notes_for_next' => fake()->optional()->sentence(),
            ],
        ];
    }
}
