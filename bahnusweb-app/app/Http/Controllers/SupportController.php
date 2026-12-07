<?php

namespace App\Http\Controllers;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class SupportController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()?->role === 'nelayan', 403, 'Halaman ini khusus untuk Nelayan.');

        $materials = DB::table('readingmats')
            ->orderByDesc('id')
            ->get();

        $trainings = DB::table('trainings')
            ->orderBy('class_date')
            ->get();

        $enrolledIds = DB::table('usertrainpivots')
            ->where('user_id', $request->user()->id)
            ->pluck('training_id')
            ->map(fn ($id) => (int) $id)
            ->values();

        return Inertia::render('seller/support', [
            'materials' => $materials,
            'trainings' => $trainings,
            'enrolledIds' => $enrolledIds,
        ]);
    }

    public function bookTraining(Request $request, string $id): RedirectResponse
    {
        abort_unless($request->user()?->role === 'nelayan', 403, 'Aksi ini khusus untuk Nelayan.');

        $training = DB::table('trainings')->where('id', $id)->first();
        if (! $training) {
            abort(404);
        }

        $userId = $request->user()->id;

        $alreadyEnrolled = DB::table('usertrainpivots')
            ->where('training_id', $training->id)
            ->where('user_id', $userId)
            ->exists();

        if (! $alreadyEnrolled) {
            DB::table('usertrainpivots')->insert([
                'training_id' => $training->id,
                'user_id' => $userId,
                'status' => 'enrolled',
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            DB::table('trainings')
                ->where('id', $training->id)
                ->increment('student_amount');
        }

        return back();
    }
}