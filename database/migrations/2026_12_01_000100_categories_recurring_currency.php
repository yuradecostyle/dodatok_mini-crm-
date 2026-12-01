<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

/**
 * Статті витрат/доходів (редагований список), одноразові/постійні витрати,
 * категорія й напрям для очікуваних оплат, валюта обліку.
 */
return new class extends Migration
{
    private const DEFAULTS = [
        'personal' => ['Їжа', 'Одяг', 'Телефон', 'Барбершоп', 'Психолог', 'Спорт', 'Хобі', 'Транспорт', 'Здоровʼя', 'Інше'],
        'production' => ['Інструмент', 'Ремонт', 'Генератор', 'Матеріали', 'Комплектуючі', 'Доставка', 'Оренда цеху', 'Оплата постачальнику', 'Інше'],
        'showroom' => ['Інструмент', 'Роботи', 'Комуналка', 'Оренда', 'Реклама', 'Інше'],
        'salary' => ['Цех', 'Шоурум'],
        'home' => ['Продукти', 'Комунальні', 'Ремонт', 'Побутова хімія', 'Техніка', 'Інше'],
        'income' => ['Оплата від клієнта', 'Продажі', 'Інвестиції', 'Повернення боргу', 'Інше'],
    ];

    public function up(): void
    {
        Schema::create('categories', function (Blueprint $t) {
            $t->id();
            $t->string('scope', 20); // personal | production | showroom | salary | home | income
            $t->string('name', 60);
            $t->integer('position')->default(0);
            $t->timestamps();
            $t->index('scope');
        });

        $now = now();
        $seen = [];
        foreach (self::DEFAULTS as $scope => $names) {
            foreach ($names as $i => $name) {
                DB::table('categories')->insert(['scope' => $scope, 'name' => $name, 'position' => $i + 1, 'created_at' => $now, 'updated_at' => $now]);
                $seen[$scope.'|'.mb_strtolower($name)] = true;
            }
        }
        // Статті, які вже використовувалися в операціях
        foreach (DB::table('transactions')->select('type', 'scope', 'category')->distinct()->get() as $row) {
            $scope = $row->type === 'income' ? 'income' : ($row->scope ?: null);
            if (! $scope || ! $row->category) {
                continue;
            }
            $key = $scope.'|'.mb_strtolower($row->category);
            if (isset($seen[$key])) {
                continue;
            }
            $seen[$key] = true;
            DB::table('categories')->insert(['scope' => $scope, 'name' => $row->category, 'position' => 100, 'created_at' => $now, 'updated_at' => $now]);
        }

        Schema::table('transactions', function (Blueprint $t) {
            $t->boolean('recurring')->default(false)->after('note');
        });

        Schema::table('settlements', function (Blueprint $t) {
            $t->string('scope', 20)->nullable()->after('direction');
            $t->string('category', 60)->nullable()->after('scope');
        });
        Schema::table('settlements', function (Blueprint $t) {
            $t->string('counterparty')->nullable()->change();
        });

        DB::table('settings')->updateOrInsert(['key' => 'currency'], ['value' => 'UAH']);
    }

    public function down(): void
    {
        Schema::table('settlements', function (Blueprint $t) {
            $t->dropColumn(['scope', 'category']);
        });
        Schema::table('transactions', function (Blueprint $t) {
            $t->dropColumn('recurring');
        });
        Schema::dropIfExists('categories');
    }
};
