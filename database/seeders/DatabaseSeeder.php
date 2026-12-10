<?php

namespace Database\Seeders;

use App\Models\DetailOrder;
use App\Models\Katering;
use App\Models\Menu;
use App\Models\Order;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Akun Merchant
        $merchant1 = User::create([
            'nama'     => 'Budi Santoso (Katering Berkah)',
            'email'    => 'merchant1@example.com',
            'password' => Hash::make('password'),
            'role'     => 'merchant',
        ]);

        $merchant2 = User::create([
            'nama'     => 'Siti Aminah (Dapur Nusantara)',
            'email'    => 'merchant2@example.com',
            'password' => Hash::make('password'),
            'role'     => 'merchant',
        ]);

        // 2. Akun Customer (Kantor)
        $customer1 = User::create([
            'nama'     => 'PT Maju Bersama',
            'email'    => 'customer1@example.com',
            'password' => Hash::make('password'),
            'role'     => 'customer',
        ]);

        $customer2 = User::create([
            'nama'     => 'CV Teknologi Kreatif',
            'email'    => 'customer2@example.com',
            'password' => Hash::make('password'),
            'role'     => 'customer',
        ]);

        // 3. Profil Katering
        $katering1 = Katering::create([
            'id_merchant' => $merchant1->id,
            'nama'        => 'Katering Berkah Nusantara',
            'deskripsi'   => 'Spesialis nasi box dan paket makan siang kantor higienis dan tepat waktu.',
            'kota'        => 'Bandung',
            'alamat'      => 'Jl. Soekarno Hatta No. 120, Bandung',
            'telepon'     => '081234567890',
        ]);

        $katering2 = Katering::create([
            'id_merchant' => $merchant2->id,
            'nama'        => 'Dapur Makan Siang Jakarta',
            'deskripsi'   => 'Menyediakan prasmanan, bento, dan nasi box untuk kebutuhan karyawan kantor.',
            'kota'        => 'Jakarta',
            'alamat'      => 'Jl. Sudirman Kav. 45, Jakarta Selatan',
            'telepon'     => '081298765432',
        ]);

        // 4. Menu Makanan (dengan foto dari Pinterest MCP)
        $menu1 = Menu::create([
            'id_katering' => $katering1->id,
            'nama'        => 'Paket Nasi Box Ayam Bakar Madu',
            'deskripsi'   => 'Nasi putih, ayam bakar madu, tahu tempe, sambal terasi, dan lalapan.',
            'harga'       => 28000,
            'foto'        => 'menus/menu1.jpg',
            'jenis'       => 'Nasi Box',
            'status'      => 'tersedia',
        ]);

        $menu2 = Menu::create([
            'id_katering' => $katering1->id,
            'nama'        => 'Paket Nasi Box Rendang Sapi',
            'deskripsi'   => 'Nasi putih, rendang daging sapi empuk, sayur nangka, dan sambal hijau.',
            'harga'       => 35000,
            'foto'        => 'menus/menu2.jpg',
            'jenis'       => 'Nasi Box',
            'status'      => 'tersedia',
        ]);

        $menu3 = Menu::create([
            'id_katering' => $katering1->id,
            'nama'        => 'Paket Bento Kantor Teriyaki',
            'deskripsi'   => 'Nasi pulen, chicken teriyaki, egg roll, dan salad segar.',
            'harga'       => 32000,
            'foto'        => 'menus/menu3.jpg',
            'jenis'       => 'Bento',
            'status'      => 'tersedia',
        ]);

        $menu4 = Menu::create([
            'id_katering' => $katering2->id,
            'nama'        => 'Paket Prasmanan Hemat Kantor',
            'deskripsi'   => 'Minimal 20 porsi: nasi, ayam goreng lengkuas, capcay, kerupuk, dan buah.',
            'harga'       => 30000,
            'foto'        => 'menus/menu4.jpg',
            'jenis'       => 'Prasmanan',
            'status'      => 'tersedia',
        ]);

        $menu5 = Menu::create([
            'id_katering' => $katering2->id,
            'nama'        => 'Paket Nasi Liwet Komplit',
            'deskripsi'   => 'Nasi liwet gurih, ayam suwir kemangi, telur balado, dan tempe orek.',
            'harga'       => 29000,
            'foto'        => 'menus/menu5.jpg',
            'jenis'       => 'Nasi Box',
            'status'      => 'tersedia',
        ]);

        // 5. Contoh Order & Detail Order
        $order1 = Order::create([
            'id_client'          => $customer1->id,
            'id_katering'        => $katering1->id,
            'no_invoice'         => 'INV-20261210-DEMO01',
            'total_harga'        => 28000 * 25,
            'status'             => 'diproses',
            'tanggal_pengiriman' => now()->addDays(1)->toDateString(),
            'alamat_pengiriman'  => 'Gedung Graha Maju Lt. 4, Jl. Asia Afrika No. 10, Bandung',
        ]);

        DetailOrder::create([
            'id_order'     => $order1->id,
            'id_menu'      => $menu1->id,
            'harga_satuan' => $menu1->harga,
            'jumlah'       => 25,
            'subtotal'     => $menu1->harga * 25,
            'catatan'      => 'Sambal dipisah untuk 5 porsi',
        ]);

        $order2 = Order::create([
            'id_client'          => $customer2->id,
            'id_katering'        => $katering2->id,
            'no_invoice'         => 'INV-20261210-DEMO02',
            'total_harga'        => 30000 * 30,
            'status'             => 'selesai',
            'tanggal_pengiriman' => now()->toDateString(),
            'alamat_pengiriman'  => 'Menara Kreatif Lt. 8, Jl. Jend. Sudirman, Jakarta',
        ]);

        DetailOrder::create([
            'id_order'     => $order2->id,
            'id_menu'      => $menu4->id,
            'harga_satuan' => $menu4->harga,
            'jumlah'       => 30,
            'subtotal'     => $menu4->harga * 30,
            'catatan'      => null,
        ]);
    }
}
