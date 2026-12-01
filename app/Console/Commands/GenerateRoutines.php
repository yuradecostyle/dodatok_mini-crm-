<?php

namespace App\Console\Commands;

use App\Models\Routine;
use Illuminate\Console\Command;

class GenerateRoutines extends Command
{
    protected $signature = 'routines:generate';

    protected $description = 'Продовжити регулярні справи на наступні тижні';

    public function handle(): int
    {
        $made = 0;
        Routine::query()->where(fn ($q) => $q->whereNull('end_date')->orWhereDate('end_date', '>=', now()->toDateString()))
            ->get()->each(function (Routine $r) use (&$made) {
                $made += $r->generate();
            });
        if ($made) {
            $this->info("Створено справ: $made");
        }

        return self::SUCCESS;
    }
}
