-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Dec 10, 2026 at 09:15 AM
-- Server version: 8.0.30
-- PHP Version: 7.4.33

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `marketplacekatering`
--

-- --------------------------------------------------------

--
-- Table structure for table `cache`
--

CREATE TABLE `cache` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `value` mediumtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `cache_locks`
--

CREATE TABLE `cache_locks` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `owner` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `detail_orders`
--

CREATE TABLE `detail_orders` (
  `id` bigint UNSIGNED NOT NULL,
  `id_order` bigint UNSIGNED NOT NULL,
  `id_menu` bigint UNSIGNED NOT NULL,
  `harga_satuan` bigint UNSIGNED NOT NULL,
  `jumlah` int UNSIGNED NOT NULL,
  `subtotal` bigint UNSIGNED NOT NULL,
  `catatan` text COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `detail_orders`
--

INSERT INTO `detail_orders` (`id`, `id_order`, `id_menu`, `harga_satuan`, `jumlah`, `subtotal`, `catatan`, `created_at`, `updated_at`) VALUES
(1, 1, 1, 16000, 12, 192000, NULL, '2026-12-10 01:47:11', '2026-12-10 01:47:11'),
(2, 2, 2, 28000, 25, 700000, 'Sambal dipisah untuk 5 porsi', '2026-12-10 02:13:58', '2026-12-10 02:13:58'),
(3, 3, 5, 30000, 30, 900000, NULL, '2026-12-10 02:13:58', '2026-12-10 02:13:58'),
(4, 4, 5, 30000, 4, 120000, NULL, '2026-12-10 02:15:01', '2026-12-10 02:15:01'),
(5, 4, 6, 29000, 6, 174000, NULL, '2026-12-10 02:15:01', '2026-12-10 02:15:01');

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint UNSIGNED NOT NULL,
  `uuid` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `connection` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `queue` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `exception` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint UNSIGNED NOT NULL,
  `queue` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `attempts` tinyint UNSIGNED NOT NULL,
  `reserved_at` int UNSIGNED DEFAULT NULL,
  `available_at` int UNSIGNED NOT NULL,
  `created_at` int UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `job_batches`
--

CREATE TABLE `job_batches` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `total_jobs` int NOT NULL,
  `pending_jobs` int NOT NULL,
  `failed_jobs` int NOT NULL,
  `failed_job_ids` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `options` mediumtext COLLATE utf8mb4_unicode_ci,
  `cancelled_at` int DEFAULT NULL,
  `created_at` int NOT NULL,
  `finished_at` int DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `katerings`
--

CREATE TABLE `katerings` (
  `id` bigint UNSIGNED NOT NULL,
  `id_merchant` bigint UNSIGNED NOT NULL,
  `nama` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `deskripsi` text COLLATE utf8mb4_unicode_ci,
  `kota` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `alamat` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `telepon` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `katerings`
--

INSERT INTO `katerings` (`id`, `id_merchant`, `nama`, `deskripsi`, `kota`, `alamat`, `telepon`, `created_at`, `updated_at`) VALUES
(1, 2, 'Ayam Geprek Pak B', 'Menyediakan Berbagai Jenis Menu Ayam', 'Bandung', 'JL Soekarno Hatta', '0812345678', '2026-12-10 00:23:37', '2026-12-10 00:23:37'),
(2, 3, 'Katering Berkah Nusantara', 'Spesialis nasi box dan paket makan siang kantor higienis dan tepat waktu.', 'Bandung', 'Jl. Soekarno Hatta No. 120, Bandung', '081234567890', '2026-12-10 02:13:58', '2026-12-10 02:13:58'),
(3, 4, 'Dapur Makan Siang Jakarta', 'Menyediakan prasmanan, bento, dan nasi box untuk kebutuhan karyawan kantor.', 'Jakarta', 'Jl. Sudirman Kav. 45, Jakarta Selatan', '081298765432', '2026-12-10 02:13:58', '2026-12-10 02:13:58');

-- --------------------------------------------------------

--
-- Table structure for table `menus`
--

CREATE TABLE `menus` (
  `id` bigint UNSIGNED NOT NULL,
  `id_katering` bigint UNSIGNED NOT NULL,
  `nama` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `deskripsi` text COLLATE utf8mb4_unicode_ci,
  `harga` bigint UNSIGNED NOT NULL,
  `foto` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `jenis` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` enum('tersedia','habis') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'tersedia',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `menus`
--

INSERT INTO `menus` (`id`, `id_katering`, `nama`, `deskripsi`, `harga`, `foto`, `jenis`, `status`, `created_at`, `updated_at`) VALUES
(1, 1, 'Ayam Geprek Pak B', 'Ayam', 16000, 'menus/ptwOwqM8znw1gcCsVU2sawcEdtRVoHFZ6irkQ4tF.jpg', 'Nasi Box', 'tersedia', '2026-12-10 01:36:30', '2026-12-10 01:36:30'),
(2, 2, 'Paket Nasi Box Ayam Bakar Madu', 'Nasi putih, ayam bakar madu, tahu tempe, sambal terasi, dan lalapan.', 28000, 'menus/menu1.jpg', 'Nasi Box', 'tersedia', '2026-12-10 02:13:58', '2026-12-10 02:13:58'),
(3, 2, 'Paket Nasi Box Rendang Sapi', 'Nasi putih, rendang daging sapi empuk, sayur nangka, dan sambal hijau.', 35000, 'menus/menu2.jpg', 'Nasi Box', 'tersedia', '2026-12-10 02:13:58', '2026-12-10 02:13:58'),
(4, 2, 'Paket Bento Kantor Teriyaki', 'Nasi pulen, chicken teriyaki, egg roll, dan salad segar.', 32000, 'menus/menu3.jpg', 'Bento', 'tersedia', '2026-12-10 02:13:58', '2026-12-10 02:13:58'),
(5, 3, 'Paket Prasmanan Hemat Kantor', 'Minimal 20 porsi: nasi, ayam goreng lengkuas, capcay, kerupuk, dan buah.', 30000, 'menus/menu4.jpg', 'Prasmanan', 'tersedia', '2026-12-10 02:13:58', '2026-12-10 02:13:58'),
(6, 3, 'Paket Nasi Liwet Komplit', 'Nasi liwet gurih, ayam suwir kemangi, telur balado, dan tempe orek.', 29000, 'menus/menu5.jpg', 'Nasi Box', 'tersedia', '2026-12-10 02:13:58', '2026-12-10 02:13:58');

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int UNSIGNED NOT NULL,
  `migration` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `batch` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '0001_01_01_000000_create_users_table', 1),
(2, '0001_01_01_000001_create_cache_table', 1),
(3, '0001_01_01_000002_create_jobs_table', 1),
(4, '2026_12_09_065912_initializng_database', 1);

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `id` bigint UNSIGNED NOT NULL,
  `id_client` bigint UNSIGNED NOT NULL,
  `id_katering` bigint UNSIGNED NOT NULL,
  `no_invoice` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `total_harga` bigint UNSIGNED NOT NULL,
  `status` enum('pending','diproses','selesai','batal') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'pending',
  `tanggal_pengiriman` date NOT NULL,
  `alamat_pengiriman` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `orders`
--

INSERT INTO `orders` (`id`, `id_client`, `id_katering`, `no_invoice`, `total_harga`, `status`, `tanggal_pengiriman`, `alamat_pengiriman`, `created_at`, `updated_at`) VALUES
(1, 1, 1, 'INV-20261210-QQUFW4', 192000, 'selesai', '2026-12-10', 'soekrno hatta', '2026-12-10 01:47:11', '2026-12-10 01:55:08'),
(2, 5, 2, 'INV-20261210-DEMO01', 700000, 'diproses', '2026-12-11', 'Gedung Graha Maju Lt. 4, Jl. Asia Afrika No. 10, Bandung', '2026-12-10 02:13:58', '2026-12-10 02:13:58'),
(3, 6, 3, 'INV-20261210-DEMO02', 900000, 'selesai', '2026-12-10', 'Menara Kreatif Lt. 8, Jl. Jend. Sudirman, Jakarta', '2026-12-10 02:13:58', '2026-12-10 02:13:58'),
(4, 1, 3, 'INV-20261210-14I2O3', 294000, 'pending', '2026-12-10', 'soekarno Hatta', '2026-12-10 02:15:01', '2026-12-10 02:15:01');

-- --------------------------------------------------------

--
-- Table structure for table `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_id` bigint UNSIGNED DEFAULT NULL,
  `ip_address` varchar(45) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `user_agent` text COLLATE utf8mb4_unicode_ci,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `last_activity` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `sessions`
--

INSERT INTO `sessions` (`id`, `user_id`, `ip_address`, `user_agent`, `payload`, `last_activity`) VALUES
('IJ8D8QmE5XISP33SRPA9F05uVL9mhOoSivkiuLrO', 1, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36', 'YTo1OntzOjY6Il90b2tlbiI7czo0MDoiZno0Q0JtREx4cXgxUGhNdlRMaXpGUGptbG82UmR1VTNham9rUDlDMyI7czo2OiJfZmxhc2giO2E6Mjp7czozOiJvbGQiO2E6MDp7fXM6MzoibmV3IjthOjA6e319czo1MDoibG9naW5fd2ViXzU5YmEzNmFkZGMyYjJmOTQwMTU4MGYwMTRjN2Y1OGVhNGUzMDk4OWQiO2k6MTtzOjE3OiJwYXNzd29yZF9oYXNoX3dlYiI7czo2NDoiNjY1Nzc3ZDY0MTZlZTM4MjIyMDNhMjAyMWNhY2Y4ODczYjRhMjg0Y2Y5ZTYyNWMxMTI5MTAxYTNkNjI2OWQ2OSI7czo5OiJfcHJldmlvdXMiO2E6Mjp7czozOiJ1cmwiO3M6MjY6Imh0dHA6Ly9sb2NhbGhvc3Q6ODAwMC9tZW51IjtzOjU6InJvdXRlIjtzOjEwOiJtZW51LmluZGV4Ijt9fQ==', 1796894101);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint UNSIGNED NOT NULL,
  `nama` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` enum('merchant','customer') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'customer',
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `remember_token` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `nama`, `email`, `role`, `email_verified_at`, `password`, `remember_token`, `created_at`, `updated_at`) VALUES
(1, 'a@gmail.com', 'a@gmail.com', 'customer', NULL, '$2y$12$/I/GlYPpSOvkjPImkGSFsO3Oxv0jJIoQKrW22zhMZnV5KXQPiQ0Ja', NULL, '2026-12-09 22:25:05', '2026-12-09 22:25:05'),
(2, 'b@gmail.com', 'b@gmail.com', 'merchant', NULL, '$2y$12$bqkvAJ.6.uEccN0RmWaJ1.i7fKoMEbP2jNo2Pbl6l3E021fzrwbc2', NULL, '2026-12-09 23:00:49', '2026-12-09 23:00:49'),
(3, 'Budi Santoso (Katering Berkah)', 'merchant1@example.com', 'merchant', NULL, '$2y$12$k2Kv6gojHsbabiE2DRuDLuivjBLEiKNMHIT/W4917KtCA5SU1ZiUG', NULL, '2026-12-10 02:13:57', '2026-12-10 02:13:57'),
(4, 'Siti Aminah (Dapur Nusantara)', 'merchant2@example.com', 'merchant', NULL, '$2y$12$zJ3In0WqqnhgtHH.nI6C8OgIyQUkfV3G36eANHTSIwjtPhq9wWoK6', NULL, '2026-12-10 02:13:57', '2026-12-10 02:13:57'),
(5, 'PT Maju Bersama', 'customer1@example.com', 'customer', NULL, '$2y$12$kd.lpxWoYv/E/f810VevjOgVs1nFScdY//YNsjzwBBRmsR04slbyW', NULL, '2026-12-10 02:13:57', '2026-12-10 02:13:57'),
(6, 'CV Teknologi Kreatif', 'customer2@example.com', 'customer', NULL, '$2y$12$zsI35J8k2YTVMgK.wrN/HOvRThz7ezNaXivCNJcBAol/ven3F.VmC', NULL, '2026-12-10 02:13:57', '2026-12-10 02:13:57');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `cache`
--
ALTER TABLE `cache`
  ADD PRIMARY KEY (`key`);

--
-- Indexes for table `cache_locks`
--
ALTER TABLE `cache_locks`
  ADD PRIMARY KEY (`key`);

--
-- Indexes for table `detail_orders`
--
ALTER TABLE `detail_orders`
  ADD PRIMARY KEY (`id`),
  ADD KEY `detail_orders_id_order_foreign` (`id_order`),
  ADD KEY `detail_orders_id_menu_foreign` (`id_menu`);

--
-- Indexes for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Indexes for table `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_queue_index` (`queue`);

--
-- Indexes for table `job_batches`
--
ALTER TABLE `job_batches`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `katerings`
--
ALTER TABLE `katerings`
  ADD PRIMARY KEY (`id`),
  ADD KEY `katerings_id_merchant_foreign` (`id_merchant`);

--
-- Indexes for table `menus`
--
ALTER TABLE `menus`
  ADD PRIMARY KEY (`id`),
  ADD KEY `menus_id_katering_foreign` (`id_katering`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `orders_no_invoice_unique` (`no_invoice`),
  ADD KEY `orders_id_client_foreign` (`id_client`),
  ADD KEY `orders_id_katering_foreign` (`id_katering`);

--
-- Indexes for table `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Indexes for table `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sessions_user_id_index` (`user_id`),
  ADD KEY `sessions_last_activity_index` (`last_activity`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `detail_orders`
--
ALTER TABLE `detail_orders`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `katerings`
--
ALTER TABLE `katerings`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `menus`
--
ALTER TABLE `menus`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `detail_orders`
--
ALTER TABLE `detail_orders`
  ADD CONSTRAINT `detail_orders_id_menu_foreign` FOREIGN KEY (`id_menu`) REFERENCES `menus` (`id`) ON DELETE RESTRICT,
  ADD CONSTRAINT `detail_orders_id_order_foreign` FOREIGN KEY (`id_order`) REFERENCES `orders` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `katerings`
--
ALTER TABLE `katerings`
  ADD CONSTRAINT `katerings_id_merchant_foreign` FOREIGN KEY (`id_merchant`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `menus`
--
ALTER TABLE `menus`
  ADD CONSTRAINT `menus_id_katering_foreign` FOREIGN KEY (`id_katering`) REFERENCES `katerings` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_id_client_foreign` FOREIGN KEY (`id_client`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `orders_id_katering_foreign` FOREIGN KEY (`id_katering`) REFERENCES `katerings` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
