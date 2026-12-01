<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/** Регулярні справи (тренування, психолог…): правило повторення за днями тижня. */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('routines', function (Blueprint $t) {
            $t->id();
            $t->string('title');
            $t->string('weekdays', 20); // ISO: 1=Пн … 7=Нд, через кому
            $t->string('time', 5)->nullable();
            $t->integer('duration')->nullable();
            $t->integer('remind_minutes')->nullable();
            $t->string('priority', 10)->default('low');
            $t->foreignId('project_id')->nullable()->constrained()->nullOnDelete();
            $t->text('note')->nullable();
            $t->date('start_date');
            $t->date('end_date')->nullable();
            $t->timestamps();
        });
        Schema::table('tasks', function (Blueprint $t) {
            $t->foreignId('routine_id')->nullable()->after('project_id')->constrained()->nullOnDelete();
            $t->index(['routine_id', 'date']);
        });
    }

    public function down(): void
    {
        Schema::table('tasks', function (Blueprint $t) {
            $t->dropConstrainedForeignId('routine_id');
        });
        Schema::dropIfExists('routines');
    }
};
