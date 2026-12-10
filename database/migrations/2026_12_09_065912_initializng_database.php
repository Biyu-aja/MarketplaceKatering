<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table){
            $table->renameColumn('name', 'nama');
            $table->enum('role', ['merchant', 'customer']) -> default('customer')->after('email');
        });

        Schema::create('katerings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('id_merchant')->constrained('users')->onDelete('cascade');
            $table->string('nama');
            $table->text('deskripsi')->nullable();
            $table->string('kota');
            $table->text('alamat');
            $table->string('telepon', 20);
            $table->timestamps();
        });

        Schema::create('menus', function (Blueprint $table){
            $table->id();
            $table->foreignId('id_katering')->constrained('katerings')->onDelete('cascade');
            $table->string('nama');
            $table->text('deskripsi')->nullable();
            $table->unsignedBigInteger('harga');
            $table->string('foto')->nullable();
            $table->string('jenis'); 
            $table->enum('status', ['tersedia', 'habis'])->default('tersedia');
            $table->timestamps();
        });

        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            $table->foreignId('id_client')->constrained('users')->onDelete('cascade');
            $table->foreignId('id_katering')->constrained('katerings')->onDelete('cascade');
            $table->string('no_invoice')->unique();
            $table->unsignedBigInteger('total_harga');
            $table->enum('status', ['pending', 'diproses', 'selesai', 'batal'])->default('pending');
            $table->date('tanggal_pengiriman');
            $table->text('alamat_pengiriman');
            $table->timestamps();
        });

        Schema::create('detail_orders', function (Blueprint $table) {
            $table->id();
            $table->foreignId('id_order')->constrained('orders')->onDelete('cascade');
            $table->foreignId('id_menu')->constrained('menus')->onDelete('restrict');
            $table->unsignedBigInteger('harga_satuan');
            $table->unsignedInteger('jumlah');
            $table->unsignedBigInteger('subtotal');
            $table->text('catatan')->nullable();
            $table->timestamps();
        });

    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        //
    }
};
