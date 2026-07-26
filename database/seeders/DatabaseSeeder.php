<?php

namespace Database\Seeders;

use App\Enums\ProjectState;
use App\Models\Project;
use App\Models\StateHistory;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Create demo operator
        $operator = User::firstOrCreate(
            ['email' => 'operator@flowcut.dev'],
            [
                'name'     => 'Demo Operator',
                'password' => Hash::make('password'),
            ]
        );

        // Create a sample project in mid-pipeline
        $project = Project::firstOrCreate(
            ['project_id' => 'VID_2607_ANIME01'],
            [
                'title'      => 'Anime Short — Episode 01',
                'description'=> '120-shot anime video production pipeline demo.',
                'state'      => ProjectState::GEN_IMAGE_DAY_1,
                'created_by' => $operator->id,
            ]
        );

        // Seed some state history
        if ($project->stateHistories()->count() === 0) {
            StateHistory::create([
                'project_id'         => $project->id,
                'operator_id'        => $operator->id,
                'from_state'         => ProjectState::DRAFT,
                'to_state'           => ProjectState::SCRIPT_READY,
                'time_spent_minutes' => 90,
                'context_payload'    => [
                    'work_done'      => 'Wrote full script, recorded voiceover, generated 120 prompts.',
                    'output_url'     => 'https://drive.google.com/drive/folders/example',
                    'notes_for_next' => 'Prompts are in the shared folder. Start with Shot_01.',
                ],
            ]);

            StateHistory::create([
                'project_id'         => $project->id,
                'operator_id'        => $operator->id,
                'from_state'         => ProjectState::SCRIPT_READY,
                'to_state'           => ProjectState::GEN_IMAGE_DAY_1,
                'time_spent_minutes' => 60,
                'context_payload'    => [
                    'work_done'      => 'Generated 40 images (Shot_01–Shot_40) using Leonardo.ai.',
                    'output_url'     => 'https://drive.google.com/drive/folders/example',
                    'notes_for_next' => 'Anime XL style locked. Shot_12 had arm glitch — fixed in Shot_12_v2.png. Next shift starts from Prompt #41.',
                ],
            ]);
        }

        // A fresh project in DRAFT
        Project::firstOrCreate(
            ['project_id' => 'VID_2507_FANTASY02'],
            [
                'title'      => 'Fantasy World — Episode 02',
                'description'=> 'Fantasy landscape video production.',
                'state'      => ProjectState::DRAFT,
                'created_by' => $operator->id,
            ]
        );
    }
}
