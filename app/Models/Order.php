<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    protected $fillable = [
        'no_invoice',
        'total_harga',
        'status',
        'tanggal_pengiriman',
        'alamat_pengiriman',
        'id_client',
        'id_katering',
    ];

    public function client(){
        return $this->belongsTo(User::class, 'id_client');
    }
    public function katering(){
        return $this->belongsTo(Katering::class, 'id_katering');
    }
    public function detailOrders(){
        return $this->hasMany(DetailOrder::class, 'id_order');
    }
}
