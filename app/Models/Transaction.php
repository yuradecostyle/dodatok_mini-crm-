<?php

namespace App\Models;

use App\Models\Concerns\HasMoney;
use Illuminate\Database\Eloquent\Model;

class Transaction extends Model
{
    use HasMoney;

    public const SCOPES = ['personal', 'production', 'showroom', 'salary', 'home'];
    public const KINDS = ['regular', 'supplier', 'client', 'investment', 'utility'];

    protected $guarded = ['id', 'created_at', 'updated_at'];

    protected function casts(): array
    {
        return $this->moneyCasts() + [
            'amount' => 'float', 'date' => 'date:Y-m-d', 'recurring' => 'boolean',
            'settlement_id' => 'integer', 'utility_id' => 'integer', 'project_id' => 'integer', 'deal_id' => 'integer', 'account_id' => 'integer',
        ];
    }
}
