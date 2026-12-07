<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
               $admin = User::updateOrCreate(
            ['email' => 'admin@baharinusantara.com'],
            [
                'name' => 'admin',
                'no_telp' => '080000000001',
                'balance' => 0,
                'role' => 'admin',
                'password' => Hash::make('admin123'),
            ]
        );

        if (DB::table('team_members')->count() === 0) {
            $now = now();
            DB::table('team_members')->insert([
                [
                    'name' => 'AEL',
                    'role_title' => 'Tim Pengembang',
                    'short_info' => 'Bahari Nusantara',
                    'bio' => 'Deskripsi singkat dapat diisi atau diubah melalui halaman Admin.',
                    'photo_path' => '/images/team/AEL.jpg',
                    'created_at' => $now,
                    'updated_at' => $now,
                ],
                [
                    'name' => 'PIN',
                    'role_title' => 'Tim Pengembang',
                    'short_info' => 'Bahari Nusantara',
                    'bio' => 'Deskripsi singkat dapat diisi atau diubah melalui halaman Admin.',
                    'photo_path' => '/images/team/PIN.jpg',
                    'created_at' => $now,
                    'updated_at' => $now,
                ],
                [
                    'name' => 'RMA',
                    'role_title' => 'Tim Pengembang',
                    'short_info' => 'Bahari Nusantara',
                    'bio' => 'Deskripsi singkat dapat diisi atau diubah melalui halaman Admin.',
                    'photo_path' => '/images/team/RMA.JPG',
                    'created_at' => $now,
                    'updated_at' => $now,
                ],
                [
                    'name' => 'RMT',
                    'role_title' => 'Tim Pengembang',
                    'short_info' => 'Bahari Nusantara',
                    'bio' => 'Deskripsi singkat dapat diisi atau diubah melalui halaman Admin.',
                    'photo_path' => '/images/team/RMT.jpg',
                    'created_at' => $now,
                    'updated_at' => $now,
                ],
                [
                    'name' => 'UPI',
                    'role_title' => 'Tim Pengembang',
                    'short_info' => 'Bahari Nusantara',
                    'bio' => 'Deskripsi singkat dapat diisi atau diubah melalui halaman Admin.',
                    'photo_path' => '/images/team/UPI.JPG',
                    'created_at' => $now,
                    'updated_at' => $now,
                ],
            ]);
        }
                if (DB::table('readingmats')->count() === 0) {
            $now = now();
            DB::table('readingmats')->insert([
                [
                    'topic' => 'Program BBM Subsidi Nelayan (Solar Bersubsidi)',
                    'infotexts' => 'Nelayan kecil di Desa Bahari Jaya, Kec. Paciran berhak mengajukan surat rekomendasi pembelian BBM Solar bersubsidi melalui kelompok nelayan / Dinas Perikanan Kab. Lamongan. Siapkan KTP, Kartu KUSUKA, dan data kapal (< 30 GT) untuk pengambilan di SPBUN terdekat.',
                    'extra_links' => 'https://kkp.go.id',
                    'created_at' => $now,
                    'updated_at' => $now,
                ],
                [
                    'topic' => 'Bantuan Asuransi Nelayan (BPAN)',
                    'infotexts' => 'Program Bantuan Premi Asuransi Nelayan melindungi nelayan dari risiko kecelakaan saat melaut. Pendaftaran dapat dilakukan melalui koperasi nelayan Desa Bahari Jaya dengan melampirkan KTP, Kartu Keluarga, dan Kartu KUSUKA aktif.',
                    'extra_links' => 'https://kkp.go.id',
                    'created_at' => $now,
                    'updated_at' => $now,
                ],
                [
                    'topic' => 'Panduan Penanganan & Pengolahan Hasil Laut',
                    'infotexts' => 'Segera dinginkan ikan hasil tangkapan dengan es curai (rasio 1:1) setelah didaratkan di TPI untuk menjaga kesegaran. Ikan bernilai tambah dapat diolah menjadi fillet beku, ikan asin higienis, atau abon ikan agar harga jual lebih tinggi.',
                    'extra_links' => 'https://kkp.go.id',
                    'created_at' => $now,
                    'updated_at' => $now,
                ],
            ]);
        }

        if (DB::table('trainings')->count() === 0) {
            $now = now();
            DB::table('trainings')->insert([
                [
                    'presenter_name' => 'Dinas Perikanan Kab. Lamongan',
                    'topic' => 'Pelatihan Pengolahan Hasil Laut Bernilai Jual Tinggi',
                    'class_date' => now()->addDays(7)->toDateString(),
                    'student_amount' => 12,
                    'student_id' => $admin->id,
                    'location_name' => 'Balai Nelayan Desa Bahari Jaya, Kec. Paciran',
                    'location_link' => 'https://maps.google.com/?q=Paciran+Lamongan',
                    'created_at' => $now,
                    'updated_at' => $now,
                ],
                [
                    'presenter_name' => 'Tim Penyuluh Perikanan Paciran',
                    'topic' => 'Pelatihan Penanganan Ikan Segar & Keselamatan Melaut',
                    'class_date' => now()->addDays(14)->toDateString(),
                    'student_amount' => 8,
                    'student_id' => $admin->id,
                    'location_name' => 'TPI Paciran, Kab. Lamongan',
                    'location_link' => 'https://maps.google.com/?q=TPI+Paciran+Lamongan',
                    'created_at' => $now,
                    'updated_at' => $now,
                ],
            ]);
        }
    }
}