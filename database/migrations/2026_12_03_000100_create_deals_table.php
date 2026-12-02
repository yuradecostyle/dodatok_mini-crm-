<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Угоди: лід, що перейшов у роботу з клієнтом. Етапи — Заміри → Прорахунок → Продаж (або Відмова).
 * Надходження й справи можна привʼязати до угоди.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('deals', function (Blueprint $t) {
            $t->id();
            $t->unsignedBigInteger('lead_id')->nullable()->index();
            $t->string('title');
            $t->string('client');
            $t->string('contact')->nullable();
            $t->string('stage', 16)->default('measure');
            $t->decimal('amount', 14, 2)->nullable();
            $t->string('currency', 3)->default('UAH');
            $t->decimal('amount_uah', 14, 2)->nullable();
            $t->decimal('amount_usd', 14, 2)->nullable();
            $t->decimal('amount_eur', 14, 2)->nullable();
            $t->date('date');
            $t->text('note')->nullable();
            $t->timestamps();
        });

        foreach (['transactions', 'tasks'] as $table) {
            Schema::table($table, function (Blueprint $t) {
                $t->unsignedBigInteger('deal_id')->nullable()->index();
            });
        }
    }

    public function down(): void
    {
        foreach (['transactions', 'tasks'] as $table) {
            Schema::table($table, function (Blueprint $t) {
                $t->dropIndex(['deal_id']);
                $t->dropColumn('deal_id');
            });
        }
        Schema::dropIfExists('deals');
    }
};
