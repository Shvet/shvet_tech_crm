<?php

namespace App\Models;

use App\Tenancy\BelongsToTenant;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['key', 'name', 'position', 'outcome', 'win_probability', 'color', 'is_active'])]
class PipelineStage extends Model
{
    use BelongsToTenant;

    protected function casts(): array
    {
        return ['is_active' => 'boolean', 'position' => 'integer', 'win_probability' => 'integer'];
    }
}
