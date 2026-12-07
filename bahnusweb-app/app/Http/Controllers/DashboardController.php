<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Inertia\Inertia;
use Throwable;

class DashboardController extends Controller
{
    public function index()
    {
        $adm4 = '35.24.14.2003';
        $cacheKey = "bmkg_weather_v3_{$adm4}";

        $weather = Cache::get($cacheKey);

        if (! $weather) {
            try {
                $client = Http::timeout(8);

                if (app()->isLocal()) {
                    $client = $client->withoutVerifying();
                }

                $response = $client->get('https://api.bmkg.go.id/publik/prakiraan-cuaca', [
                    'adm4' => $adm4,
                ]);

                if ($response->successful()) {
                    $json = $response->json();
                    $cuacaGroups = $json['data'][0]['cuaca'] ?? [];
                    $firstSlot = $cuacaGroups[0][0] ?? null;

                    $lokasi = $json['lokasi'] ?? ($json['data'][0]['lokasi'] ?? []);
                   $locationParts = array_filter([
    isset($lokasi['kecamatan']) ? 'Kec. ' . $lokasi['kecamatan'] : null,
    $lokasi['kotkab'] ?? null,
    $lokasi['provinsi'] ?? null,
]);
                    $locationLabel = ! empty($locationParts) ? implode(', ', $locationParts) : null;

                    if (is_array($firstSlot) && isset($firstSlot['t'], $firstSlot['hu'])) {
                        $weather = [
                            'temperature' => $firstSlot['t'],
                            'humidity' => $firstSlot['hu'],
                            'location' => $locationLabel,
                        ];

                        // Cache 10 menit agar dashboard cepat tapi tetap ter-update berkala
                        Cache::put($cacheKey, $weather, now()->addMinutes(10));
                    }
                }
            } catch (Throwable $e) {
                $weather = null;
            }
        }

        return Inertia::render('dashboard', [
            'weather' => $weather ?? [
                'temperature' => null,
                'humidity' => null,
                'location' => null,
            ],
        ]);
    }
}