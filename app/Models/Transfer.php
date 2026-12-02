<?php

namespace App\Models;

use App\Models\Concerns\HasMoney;
use Illuminate\Database\Eloquent\Model;

/** Переказ між рахунками: повернення коштів на кредитку, зняття готівки, обмін валют. */
class Transfer extends Model
{
    use HasMoney;

    protected $guarded = ['id', 'created_at', 'updated_at'];

    protected function casts(): array
    {
        return $this->moneyCasts() + [
            'amount' => 'float', 'to_amount' => 'float', 'date' => 'date:Y-m-d',
            'from_account_id' => 'integer', 'to_account_id' => 'integer',
        ];
    }
}
