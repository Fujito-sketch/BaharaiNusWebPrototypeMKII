<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ReadingMats;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Throwable;

class AdminController extends Controller
{
    private array $allowedTables = ['users', 'listings', 'complaints', 'trainings', 'readingmats', 'team_members'];

    public function index(Request $request): Response
    {
        if (! $request->session()->get('is_admin_authenticated')) {
            return Inertia::render('admin/login');
        }

        return Inertia::render('admin/dashboard', [
            'adminUsername' => $request->session()->get('admin_username', 'admin'),
            'datasets' => [
                'users' => DB::table('users')
                    ->select('id', 'name', 'email', 'no_telp', 'balance', 'role', 'created_at', 'updated_at')
                    ->orderByDesc('id')
                    ->get(),
                'listings' => DB::table('listings')->orderByDesc('id')->get(),
                'complaints' => DB::table('complaints')->orderByDesc('id')->get(),
                'trainings' => DB::table('trainings')->orderByDesc('id')->get(),
                'readingmats' => DB::table('readingmats')->orderByDesc('id')->get(),
                'team_members' => DB::table('team_members')->orderBy('id')->get(),
            ],
        ]);
    }

    public function login(Request $request): RedirectResponse
    {
        $credentials = $request->validate([
            'username' => ['required', 'string'],
            'password' => ['required', 'string'],
        ]);

        $username = trim($credentials['username']);
        $password = $credentials['password'];

        $defaultAdminUser = env('ADMIN_USERNAME', 'admin');
        $defaultAdminPass = env('ADMIN_PASSWORD', 'admin123');

        $isValidDefault = ($username === $defaultAdminUser && $password === $defaultAdminPass);

        $dbAdmin = User::where('role', 'admin')
            ->where(function ($q) use ($username) {
                $q->where('name', $username)->orWhere('email', $username);
            })
            ->first();

        $isValidDbAdmin = $dbAdmin && Hash::check($password, $dbAdmin->password);

        if (! $isValidDefault && ! $isValidDbAdmin) {
            return back()->withErrors([
                'username' => 'Username atau password admin salah.',
            ]);
        }

        $request->session()->put('is_admin_authenticated', true);
        $request->session()->put('admin_username', $dbAdmin ? $dbAdmin->name : $username);

        return redirect()->route('admin.dashboard');
    }

    public function logout(Request $request): RedirectResponse
    {
        $request->session()->forget(['is_admin_authenticated', 'admin_username']);

        return redirect()->route('admin.dashboard');
    }

    public function store(Request $request, string $model): RedirectResponse
    {
        if (! $request->session()->get('is_admin_authenticated')) {
            return redirect()->route('admin.dashboard');
        }

        if (! in_array($model, $this->allowedTables, true)) {
            abort(404);
        }

        $data = $this->validateModelPayload($request, $model, false);
        $data['created_at'] = now();
        $data['updated_at'] = now();

        try {
            DB::table($model)->insert($data);
        } catch (Throwable $e) {
            return back()->withErrors([
                'general' => 'Gagal menambah data: pastikan ID relasi valid dan email/no_telp tidak duplikat.',
            ]);
        }

        return redirect()->route('admin.dashboard');
    }

    public function update(Request $request, string $model, string $id): RedirectResponse
    {
        if (! $request->session()->get('is_admin_authenticated')) {
            return redirect()->route('admin.dashboard');
        }

        if (! in_array($model, $this->allowedTables, true)) {
            abort(404);
        }

        $data = $this->validateModelPayload($request, $model, true, $id);
        $data['updated_at'] = now();

        try {
            DB::table($model)->where('id', $id)->update($data);
        } catch (Throwable $e) {
            return back()->withErrors([
                'general' => 'Gagal memperbarui data: pastikan ID relasi valid dan email/no_telp tidak duplikat.',
            ]);
        }

        return redirect()->route('admin.dashboard');
    }

    public function destroy(Request $request, string $model, string $id): RedirectResponse
    {
        if (! $request->session()->get('is_admin_authenticated')) {
            return redirect()->route('admin.dashboard');
        }

        if (! in_array($model, $this->allowedTables, true)) {
            abort(404);
        }

        DB::table($model)->where('id', $id)->delete();

        return redirect()->route('admin.dashboard');
    }

    private function validateModelPayload(Request $request, string $model, bool $isUpdate, ?string $id = null): array
    {
        return match ($model) {
            'users' => (function () use ($request, $isUpdate, $id) {
                $rules = [
                    'name' => ['required', 'string', 'max:255'],
                    'email' => ['required', 'email', 'max:255', 'unique:users,email'.($isUpdate ? ','.$id : '')],
                    'no_telp' => ['required', 'string', 'max:255', 'unique:users,no_telp'.($isUpdate ? ','.$id : '')],
                    'balance' => ['required', 'integer'],
                    'role' => ['required', 'in:pembeli,nelayan,admin'],
                    'password' => [$isUpdate ? 'nullable' : 'required', 'string', 'min:6'],
                ];
                $validated = $request->validate($rules);

                if (! empty($validated['password'])) {
                    $validated['password'] = Hash::make($validated['password']);
                } else {
                    unset($validated['password']);
                }

                return $validated;
            })(),
            'listings' => $request->validate([
                'title' => ['required', 'string', 'max:255'],
                'seller_id' => ['required', 'integer', 'exists:users,id'],
                'buyer_id' => ['nullable', 'integer', 'exists:users,id'],
                'fish_type' => ['required', 'string', 'max:255'],
                'weight' => ['required', 'integer', 'min:1'],
                'price_per_kg' => ['required', 'integer', 'min:0'],
                'collection_date' => ['required', 'date'],
                'payment_filepath' => ['required', 'string', 'max:255'],
                'payment_filename' => ['required', 'string', 'max:255'],
                'proof_filepath' => ['nullable', 'string', 'max:255'],
                'proof_filename' => ['nullable', 'string', 'max:255'],
                'location_name' => ['required', 'string', 'max:255'],
                'location_link' => ['required', 'string', 'max:255'],
                'payment_status' => ['required', 'in:unpaid,paid,cancelled'],
            ]),
            'complaints' => $request->validate([
                'user_id' => ['required', 'integer', 'exists:users,id'],
                'safety_point' => ['required', 'integer', 'min:0', 'max:100'],
                'health_point' => ['required', 'integer', 'min:0', 'max:100'],
                'fuel_point' => ['required', 'integer', 'min:0', 'max:100'],
                'equipment_point' => ['required', 'integer', 'min:0', 'max:100'],
                'comment' => ['required', 'string'],
            ]),
            'trainings' => $request->validate([
                'presenter_name' => ['required', 'string', 'max:255'],
                'topic' => ['required', 'string', 'max:255'],
                'class_date' => ['required', 'date'],
                'student_amount' => ['required', 'integer', 'min:0'],
                'student_id' => ['required', 'integer', 'exists:users,id'],
                'location_name' => ['required', 'string', 'max:255'],
                'location_link' => ['required', 'string', 'max:255'],
            ]),
                        'readingmats' => $request->validate([
                'topic' => ['required', 'string', 'max:255'],
                'infotexts' => ['required', 'string'],
                'extra_links' => ['required', 'string'],
            ]),
            'team_members' => (function () use ($request, $isUpdate, $id) {
                $validated = $request->validate([
                    'name' => ['required', 'string', 'max:255'],
                    'role_title' => ['nullable', 'string', 'max:255'],
                    'short_info' => ['nullable', 'string', 'max:255'],
                    'bio' => ['nullable', 'string'],
                    'photo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:10240'],
                ]);

                if ($request->hasFile('photo')) {
                    if ($isUpdate && $id !== null) {
                        $oldPhoto = DB::table('team_members')->where('id', $id)->value('photo_path');
                        if (is_string($oldPhoto) && str_starts_with($oldPhoto, '/storage/')) {
                            Storage::disk('public')->delete(str_replace('/storage/', '', $oldPhoto));
                        }
                    }

                    $storedPath = $request->file('photo')->store('team', 'public');
                    $validated['photo_path'] = '/storage/'.$storedPath;
                }

                unset($validated['photo']);

                return $validated;
            })(),
        };
    }

    public function addMaterial(Request $request)
    {
        $topic = $request->topic;
        $texts = $request->texts;
        $links = $request->links;

        $newReadingMats = ReadingMats::create([
            'topic' => $topic,
            'infotexts' => $texts,
            'extra_links' => $links,
        ]);
    }
}