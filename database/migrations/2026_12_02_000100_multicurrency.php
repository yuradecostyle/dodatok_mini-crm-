<?php

use App\Services\Fx;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

/**
 * Мультивалютність: кожна сума має валюту (за замовчуванням ₴) і перерахунок у ₴/$/€
 * за курсом НБУ на дату. Облікова валюта — долар.
 */
return new class extends Migration
{
    private const TABLES = ['transactions' => 'date', 'settlements' => 'date', 'utilities' => 'paid_date', 'leads' => 'date'];

    public function up(): void
    {
        Schema::create('fx_rates', function (Blueprint $t) {
            $t->string('code', 3);
            $t->date('date');
            $t->decimal('rate', 14, 6);
            $t->primary(['code', 'date']);
        });

        foreach (array_keys(self::TABLES) as $table) {
            Schema::table($table, function (Blueprint $t) {
                $t->string('currency', 3)->default('UAH')->after('amount');
                $t->decimal('amount_uah', 14, 2)->nullable()->after('currency');
                $t->decimal('amount_usd', 14, 2)->nullable()->after('amount_uah');
                $t->decimal('amount_eur', 14, 2)->nullable()->after('amount_usd');
            });
        }

        // Перерахунок наявних записів (усі вони були в гривні)
        foreach (self::TABLES as $table => $dateCol) {
            foreach (DB::table($table)->whereNotNull('amount')->get() as $row) {
                $date = $row->{$dateCol} ?? ($table === 'utilities' ? $row->period.'-01' : null) ?? now()->toDateString();
                DB::table($table)->where('id', $row->id)->update(Fx::convert((float) $row->amount, 'UAH', $date));
            }
        }

        DB::table('settings')->updateOrInsert(['key' => 'currency'], ['value' => 'USD']);
        DB::table('settings')->updateOrInsert(['key' => 'entry_currency'], ['value' => 'UAH']);
    }

    public function down(): void
    {
        foreach (array_keys(self::TABLES) as $table) {
            Schema::table($table, function (Blueprint $t) {
                $t->dropColumn(['currency', 'amount_uah', 'amount_usd', 'amount_eur']);
            });
        }
        Schema::dropIfExists('fx_rates');
    }
};
