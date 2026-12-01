<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class User extends Model
{
    protected $table = 'usuarios';

    protected $fillable = [
        'rol_id',
        'nombre',
        'apellidos',
        'email',
        'password_hash',
        'tk_ref',
        'activo',
    ];

    protected $hidden = ['password_hash', 'tk_ref'];

    protected $casts = [
        'id'     => 'integer',
        'rol_id' => 'integer',
        'activo' => 'boolean',
    ];

    public function rol(): BelongsTo
    {
        return $this->belongsTo(Role::class, 'rol_id');
    }
}
