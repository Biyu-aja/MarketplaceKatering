<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Menu extends Model
{
    protected $fillable = [
        'nama',
        'deskripsi',
        'harga',
        'foto',
        'jenis',
        'status',
        'id_katering'
    ];

    public function katering(){
        return $this->belongsTo(Katering::class, 'id_katering');
    }
}
