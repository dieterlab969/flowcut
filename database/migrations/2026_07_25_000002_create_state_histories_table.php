<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('state_histories', function (Blueprint $table) {
            $table->id();
            $table->foreignId('project_id')->constrained('projects')->cascadeOnDelete();
            $table->foreignId('operator_id')->constrained('users');
            $table->string('from_state');
            $table->string('to_state');
            $table->unsignedInteger('time_spent_minutes');
            $table->json('context_payload');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('state_histories');
    }
};
