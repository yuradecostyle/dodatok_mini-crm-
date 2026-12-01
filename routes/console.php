<?php

use Illuminate\Support\Facades\Schedule;

Schedule::command('reminders:send')->everyMinute()->withoutOverlapping();
Schedule::command('routines:generate')->dailyAt('00:10');
