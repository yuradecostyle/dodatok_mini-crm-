<?php

namespace App\Models\Concerns;

use App\Services\Fx;

/**
 * Сума з валютою: при збереженні перераховується в ₴/$/€ за курсом НБУ на дату запису.
 * Модель задає moneyDate() — дату, на яку брати курс.
 */
trait HasMoney
{
    protected static function bootHasMoney(): void
    {
        static::saving(function ($m) {
            $m->currency = $m->currency ?: 'UAH';
            if ($m->amount === null) {
                $m->amount_uah = $m->amount_usd = $m->amount_eur = null;

                return;
            }
            if ($m->isDirty(['amount', 'currency']) || $m->amount_usd === null || $m->isDirty($m->moneyDateField())) {
                foreach (Fx::convert((float) $m->amount, $m->currency, $m->moneyDate()) as $k => $v) {
                    $m->{$k} = $v;
                }
            }
        });
    }

    public function moneyDateField(): string
    {
        return 'date';
    }

    public function moneyDate()
    {
        return $this->{$this->moneyDateField()} ?: now();
    }

    protected function moneyCasts(): array
    {
        return ['amount_uah' => 'float', 'amount_usd' => 'float', 'amount_eur' => 'float'];
    }
}
