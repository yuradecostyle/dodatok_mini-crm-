<?php

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * Регулярна справа. Конкретні справи (tasks) створюються наперед на HORIZON днів
 * і щодня доповнюються командою routines:generate.
 */
class Routine extends Model
{
    public const HORIZON = 56;

    protected $guarded = ['id', 'created_at', 'updated_at'];

    protected function casts(): array
    {
        return [
            'start_date' => 'date:Y-m-d', 'end_date' => 'date:Y-m-d',
            'duration' => 'integer', 'remind_minutes' => 'integer', 'project_id' => 'integer',
        ];
    }

    public function tasks(): HasMany
    {
        return $this->hasMany(Task::class);
    }

    public function days(): array
    {
        return array_map('intval', array_filter(explode(',', (string) $this->weekdays)));
    }

    /** Створити відсутні справи від сьогодні (або дати старту) на HORIZON днів уперед. */
    public function generate(): int
    {
        $from = Carbon::today()->max($this->start_date);
        $to = Carbon::today()->addDays(self::HORIZON);
        if ($this->end_date && $this->end_date->lt($to)) {
            $to = $this->end_date->copy();
        }
        $days = $this->days();
        $existing = $this->tasks()->whereBetween('date', [$from->toDateString(), $to->toDateString()])->pluck('date')
            ->map(fn ($d) => Carbon::parse($d)->toDateString())->flip();
        $made = 0;
        for ($d = $from->copy(); $d->lte($to); $d->addDay()) {
            if (! in_array($d->dayOfWeekIso, $days, true) || isset($existing[$d->toDateString()])) {
                continue;
            }
            $this->tasks()->create([
                'title' => $this->title, 'date' => $d->toDateString(), 'time' => $this->time,
                'duration' => $this->duration, 'remind_minutes' => $this->remind_minutes,
                'priority' => $this->priority, 'project_id' => $this->project_id, 'note' => $this->note,
            ]);
            $made++;
        }

        return $made;
    }

    /** Майбутні невиконані справи серії — їх перебудовуємо при зміні правила або видаленні. */
    public function clearFuture(): void
    {
        $this->tasks()->where('done', false)->whereDate('date', '>=', Carbon::today())->delete();
    }

    protected static function booted(): void
    {
        static::created(fn (Routine $r) => $r->generate());
        static::updated(function (Routine $r) {
            $r->clearFuture();
            $r->generate();
        });
        static::deleting(fn (Routine $r) => $r->clearFuture());
    }
}
