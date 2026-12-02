<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

/**
 * Гаманець і картки: рахунки з сумою на початок, перекази між ними (повернення на кредитку, обмін валют).
 * Операції можна привʼязати до рахунку; справи — до контрагента.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('accounts', function (Blueprint $t) {
            $t->id();
            $t->string('name');
            $t->string('kind', 8)->default('cash'); // cash | card | bank
            $t->string('currency', 3)->default('UAH');
            $t->decimal('credit_limit', 14, 2)->nullable();
            $t->decimal('opening_uah', 14, 2)->default(0);
            $t->decimal('opening_usd', 14, 2)->default(0);
            $t->decimal('opening_eur', 14, 2)->default(0);
            $t->integer('position')->default(0);
            $t->timestamps();
        });

        Schema::create('transfers', function (Blueprint $t) {
            $t->id();
            $t->unsignedBigInteger('from_account_id')->nullable()->index();
            $t->unsignedBigInteger('to_account_id')->nullable()->index();
            $t->decimal('amount', 14, 2);
            $t->string('currency', 3)->default('UAH');
            $t->decimal('amount_uah', 14, 2)->nullable();
            $t->decimal('amount_usd', 14, 2)->nullable();
            $t->decimal('amount_eur', 14, 2)->nullable();
            $t->decimal('to_amount', 14, 2)->nullable();
            $t->string('to_currency', 3)->nullable();
            $t->date('date');
            $t->string('note')->nullable();
            $t->timestamps();
        });

        Schema::table('transactions', function (Blueprint $t) {
            $t->unsignedBigInteger('account_id')->nullable()->index();
        });
        Schema::table('tasks', function (Blueprint $t) {
            $t->string('counterparty')->nullable();
        });

        $now = now();
        DB::table('accounts')->insert(['name' => 'Готівка', 'kind' => 'cash', 'currency' => 'UAH', 'position' => 0, 'created_at' => $now, 'updated_at' => $now]);
    }

    public function down(): void
    {
        Schema::table('tasks', fn (Blueprint $t) => $t->dropColumn('counterparty'));
        Schema::table('transactions', function (Blueprint $t) {
            $t->dropIndex(['account_id']);
            $t->dropColumn('account_id');
        });
        Schema::dropIfExists('transfers');
        Schema::dropIfExists('accounts');
    }
};
