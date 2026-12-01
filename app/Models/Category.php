<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/** Стаття витрат або доходів у межах напряму (scope). */
class Category extends Model
{
    public const SCOPES = ['personal', 'production', 'showroom', 'salary', 'home', 'income'];

    protected $guarded = ['id', 'created_at', 'updated_at'];

    protected function casts(): array
    {
        return ['position' => 'integer'];
    }
}
