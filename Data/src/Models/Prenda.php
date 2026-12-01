<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Prenda extends Model
{
    protected $table = 'prendas';

    protected $fillable = [
        'categoria_id',
        'codigo_estilo',
        'nombre',
        'descripcion',
        'marca',
        'genero',
        'precio_costo',
        'precio_venta',
        'imagen_url',
        'activo',
    ];

    protected $casts = [
        'id'           => 'integer',
        'categoria_id' => 'integer',
        'precio_costo' => 'float',
        'precio_venta' => 'float',
        'activo'       => 'boolean',
    ];

    public function categoria(): BelongsTo
    {
        return $this->belongsTo(Categoria::class, 'categoria_id');
    }

    public function variantes(): HasMany
    {
        return $this->hasMany(Variante::class, 'prenda_id');
    }
}
