<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('ai_phone_calls', function (Blueprint $table): void {
            $table->id();
            $table->unsignedBigInteger('conversation_id')->nullable()->index();
            $table->unsignedBigInteger('workspace_id')->nullable()->index();
            $table->string('provider', 64)->nullable();
            $table->string('call_sid', 128)->nullable()->index();
            $table->string('from_number', 64)->nullable();
            $table->string('to_number', 64)->nullable();
            $table->string('direction', 16)->default('inbound');
            $table->string('status', 64)->nullable();
            $table->json('metadata')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('ai_phone_calls');
    }
};
