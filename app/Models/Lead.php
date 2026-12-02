<?php

namespace App\Models;

use App\Models\Concerns\HasMoney;
use Illuminate\Database\Eloquent\Model;

class Lead extends Model
{
    use HasMoney;

    public const STATUSES = ['new', 'work', 'offer', 'won', 'lost'];

    protected $guarded = ['id', 'created_at', 'updated_at', 'notified_on'];

    protected $hidden = ['notified_on'];

    protected function casts(): array
    {
        return $this->moneyCasts() + ['source_id' => 'integer', 'amount' => 'float', 'date' => 'date:Y-m-d', 'next_date' => 'date:Y-m-d'];
    }

    protected static function booted(): void
    {
        static::saving(function (Lead $lead) {
            if ($lead->isDirty('next_date')) {
                $lead->notified_on = null;
            }
        });
        static::deleting(fn (Lead $lead) => Deal::where('lead_id', $lead->id)->update(['lead_id' => null]));
    }
}
