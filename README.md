# Marketplace Katering

> *Catatan: File `README.md` ini disusun dengan bantuan AI.*

## Tentang Aplikasi

**Marketplace Katering** adalah aplikasi web berbasis **PHP Laravel** dan **React (Inertia.js)** yang dirancang sebagai platform kerja sama antara **perusahaan katering makanan (Merchant)** dan **kantor/perusahaan (Customer)** yang membutuhkan layanan makan siang untuk karyawannya.

### Fitur Utama
1. **Portal Katering (Merchant):**
   - Registrasi dan login ke portal merchant.
   - Pengelolaan profil katering (nama perusahaan, deskripsi, kota, alamat, dan kontak telepon).
   - Pengelolaan menu makanan (tambah, edit, hapus menu beserta deskripsi, foto, jenis, status, dan harga).
   - Daftar order & invoice yang masuk dari customer.
2. **Portal Kantor (Customer):**
   - Registrasi dan login ke portal customer.
   - Pencarian katering berdasarkan kriteria tertentu (seperti lokasi/kota dan jenis makanan).
   - Pemesanan menu makanan (pemilihan menu, jumlah porsi, dan tanggal pengiriman).
   - Akses invoice setelah pembelian dilakukan (dapat diakses oleh kedua belah pihak: merchant dan customer).

---

## Cara Instalasi & Menjalankan Proyek

### Prasyarat
- PHP 8.2+ & Composer
- Node.js & npm
- MySQL

### Langkah Instalasi
1. **Clone repository** dan masuk ke folder proyek:
   ```bash
   git clone <url-repository>
   cd MarketplaceKatering
   ```
2. **Install dependency PHP & JavaScript:**
   ```bash
   composer install
   npm install
   ```
3. **Konfigurasi environment:**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```
   Sesuaikan koneksi database MySQL pada file `.env` (`DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`).
4. **Migrasi database & symlink storage:**
   ```bash
   php artisan migrate
   php artisan storage:link
   ```
5. **Jalankan server development:**
   ```bash
   composer run dev
   ```
   Buka aplikasi di browser melalui `http://127.0.0.1:8000` (atau `http://localhost:8000`).

---

## Catatan Pengerjaan & Penggunaan Bantuan AI

Sebagai bentuk transparansi dalam proses pengerjaan proyek ini:
- **Desain & Pembuatan Database (Migration):** Dikerjakan secara **manual**.
- **Pembuatan Model & Relasi Eloquent:** Dikerjakan secara **manual** (`User`, `Katering`, `Menu`, `Order`, `DetailOrder`), dengan bantuan AI untuk **mengajari konsep** (seperti `$fillable`, relasi `belongsTo`/`hasMany`/`hasOne`, dan `onDelete`) serta **mengevaluasi** kode yang ditulis.
- **Pembuatan Controller:** Dibantu dan diajarkan oleh AI untuk `KateringController` (pencarian katering & kelola profil merchant), `MenuController` (CRUD menu & upload foto), serta `OrderController` (daftar order, checkout/pembelian dengan `DB::transaction`, invoice, dan update status).
- **Konfigurasi Routing (`routes/web.php`):** Dibantu dan diajarkan oleh AI untuk menghubungkan seluruh endpoint Portal Customer, Portal Merchant, serta Order & Invoice di dalam middleware `auth`.
- **Pengembangan Frontend (React + Inertia.js):** Dibantu oleh AI dalam penulisan syntax komponen dan halaman (`auth/register`, `welcome`, `dashboard`, `app-sidebar`, `Katering/*`, `Menu/*`, dan `Orders/*`), sementara alur fitur, konsep, dan fungsi masing-masing bagian dipahami dan diarahkan secara bertahap sambil belajar.
- **Pengembangan Selanjutnya & Dokumentasi:** AI digunakan sebagai pendamping belajar, evaluasi/review kode, serta membantu menyusun dokumentasi termasuk `README.md` ini.

### Ringkasan Estimasi Porsi Pengerjaan
Secara keseluruhan, estimasi penggunaan bantuan AI dalam proyek ini sekitar **65%** (penulisan syntax komponen/controller, debugging, dan dokumentasi), sementara **35%** dikerjakan dan diarahkan langsung (desain skema database, model & relasi awal, perancangan alur fitur, serta pengujian aplikasi).
