<?php

namespace App\Http\Controllers;

use App\Models\Listing;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Inertia\Inertia;
use Throwable;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        // 1. Ambil transaksi milik user (nelayan atau pembeli) yang berstatus 'paid', urut terbaru
        $transactions = Listing::with(['seller:id,name', 'buyer:id,name'])
            ->where('payment_status', 'paid')
            ->when($user->role === 'nelayan', function ($query) use ($user) {
                $query->where('seller_id', $user->id);
            }, function ($query) use ($user) {
                $query->where('buyer_id', $user->id);
            })
            ->orderByDesc('updated_at')
            ->orderByDesc('id')
            ->get()
            ->map(function ($listing) use ($user) {
                $counterparty = $user->role === 'nelayan'
                    ? ($listing->buyer->name ?? 'Pembeli')
                    : ($listing->seller->name ?? 'Nelayan');

                return [
                    'id' => $listing->id,
                    'username' => $counterparty,
                    'title' => $listing->title,
                    'date' => optional($listing->updated_at)->toDateString() ?? $listing->collection_date,
                    'price' => $listing->weight * $listing->price_per_kg,
                ];
            });

        // 2. Ambil cuaca real-time BMKG (Kec. Paciran, Lamongan)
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

                        Cache::put($cacheKey, $weather, now()->addMinutes(10));
                    }
                }
            } catch (Throwable $e) {
                $weather = null;
            }
        }

        return Inertia::render('dashboard', [
            'transactions' => $transactions,
            'weather' => $weather ?? [
                'temperature' => null,
                'humidity' => null,
                'location' => null,
            ],
        ]);
    }
}