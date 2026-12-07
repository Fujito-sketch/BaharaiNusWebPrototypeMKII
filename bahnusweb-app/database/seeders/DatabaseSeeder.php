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
        User::updateOrCreate(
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
    }
}