<?php

namespace App\Models;

use App\Models\Concerns\HasMoney;
use Illuminate\Database\Eloquent\Model;

/** Угода з клієнтом: Заміри → Прорахунок → Продаж (або Відмова). */
class Deal extends Model
{
    use HasMoney;

    public const STAGES = ['measure', 'calc', 'sale', 'lost'];

    protected $guarded = ['id', 'created_at', 'updated_at'];

    protected function casts(): array
    {
        return $this->moneyCasts() + ['lead_id' => 'integer', 'amount' => 'float', 'date' => 'date:Y-m-d'];
    }

    protected static function booted(): void
    {
        // Повʼязані надходження й справи лишаються, лише втрачають привʼязку
        static::deleting(function (Deal $deal) {
            Transaction::where('deal_id', $deal->id)->update(['deal_id' => null]);
            Task::where('deal_id', $deal->id)->update(['deal_id' => null]);
        });
    }
}
