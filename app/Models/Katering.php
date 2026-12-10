<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Katering extends Model
{
    protected $fillable = [
        'nama',
        'deskripsi',
        'kota',
        'alamat',
        'telepon',
        'id_merchant'
    ];

    public function merchant(){
        return $this->belongsTo(User::class, 'id_merchant');
    }

    public function menus()
    {
        return $this->hasMany(Menu::class, 'id_katering');
    }
}
