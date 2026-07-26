<?php

namespace Database\Factories;

use App\Enums\ProjectState;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class ProjectFactory extends Factory
{
    public function definition(): array
    {
        static $counter = 0;
        $counter++;

        $user = User::factory()->create();

        return [
            'project_id'  => 'VID_TEST_' . str_pad($counter, 3, '0', STR_PAD_LEFT),
            'title'       => fake()->sentence(4),
            'description' => fake()->optional()->sentence(),
            'state'       => ProjectState::DRAFT,
            'claimed_by'  => null,
            'claimed_at'  => null,
            'created_by'  => $user->id,
        ];
    }
}
