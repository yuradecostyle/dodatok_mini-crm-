<?php

namespace App\Services;

use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

/**
 * Курси валют НБУ (гривень за одиницю валюти) з кешем у таблиці fx_rates.
 * Якщо НБУ недоступний — останній відомий курс, інакше запасне значення.
 */
class Fx
{
    public const CODES = ['UAH', 'USD', 'EUR'];

    private const FALLBACK = ['USD' => 41.5, 'EUR' => 45.0];

    private static array $memo = [];

    public static function rate(string $code, $date = null): float
    {
        $code = strtoupper($code);
        if ($code === 'UAH') {
            return 1.0;
        }
        $day = Carbon::parse($date ?: now())->min(now())->toDateString();
        $key = "$code|$day";
        if (isset(self::$memo[$key])) {
            return self::$memo[$key];
        }

        $cached = DB::table('fx_rates')->where('code', $code)->where('date', $day)->value('rate');
        if ($cached) {
            return self::$memo[$key] = (float) $cached;
        }

        try {
            $res = Http::timeout(6)->get('https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange', [
                'valcode' => $code, 'date' => str_replace('-', '', $day), 'json' => '',
            ]);
            $rate = (float) ($res->json()[0]['rate'] ?? 0);
            if ($rate > 0) {
                DB::table('fx_rates')->updateOrInsert(['code' => $code, 'date' => $day], ['rate' => $rate]);

                return self::$memo[$key] = $rate;
            }
        } catch (\Throwable $e) {
            Log::warning("NBU rate $code $day: ".$e->getMessage());
        }

        $last = DB::table('fx_rates')->where('code', $code)->orderByRaw('abs(julianday(date) - julianday(?))', [$day])->value('rate');

        return self::$memo[$key] = (float) ($last ?: self::FALLBACK[$code]);
    }

    /** Сума в гривні, доларах і євро за курсом на дату. */
    public static function convert(float $amount, string $currency, $date = null): array
    {
        $uah = $amount * self::rate($currency, $date);

        return [
            'amount_uah' => round($uah, 2),
            'amount_usd' => round($uah / self::rate('USD', $date), 2),
            'amount_eur' => round($uah / self::rate('EUR', $date), 2),
        ];
    }

    public static function today(): array
    {
        return ['USD' => self::rate('USD'), 'EUR' => self::rate('EUR'), 'date' => now()->toDateString()];
    }
}
