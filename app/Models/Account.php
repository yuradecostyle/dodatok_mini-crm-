<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/** Гаманець (готівка в ₴/$/€), кредитна картка або рахунок у банку. */
class Account extends Model
{
    public const KINDS = ['cash', 'card', 'bank'];

    protected $guarded = ['id', 'created_at', 'updated_at'];

    protected function casts(): array
    {
        return [
            'credit_limit' => 'float', 'opening_uah' => 'float', 'opening_usd' => 'float', 'opening_eur' => 'float',
            'position' => 'integer',
        ];
    }

    protected static function booted(): void
    {
        // Операції лишаються, лише втрачають привʼязку до рахунку
        static::deleting(function (Account $a) {
            Transaction::where('account_id', $a->id)->update(['account_id' => null]);
            Transfer::where('from_account_id', $a->id)->update(['from_account_id' => null]);
            Transfer::where('to_account_id', $a->id)->update(['to_account_id' => null]);
            Transfer::whereNull('from_account_id')->whereNull('to_account_id')->delete();
        });
    }
}
