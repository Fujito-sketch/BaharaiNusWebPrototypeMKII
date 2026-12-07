<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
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
    }
}