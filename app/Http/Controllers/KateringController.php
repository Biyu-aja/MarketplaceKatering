<?php

namespace App\Http\Controllers;

use App\Models\Katering;
use Illuminate\Http\Request;
use Inertia\Inertia;

class KateringController extends Controller
{
    // Portal Customer: pencarian & daftar katering
    public function index(Request $request)
    {
        $katerings = Katering::query()
            ->when($request->search, function ($query, $search) {
                $query->where('nama', 'like', "%{$search}%")
                      ->orWhere('deskripsi', 'like', "%{$search}%");
            })
            ->when($request->kota, function ($query, $kota) {
                $query->where('kota', 'like', "%{$kota}%");
            })
            ->when($request->jenis, function ($query, $jenis) {
                $query->whereHas('menus', function ($q) use ($jenis) {
                    $q->where('jenis', $jenis);
                });
            })
            ->latest()
            ->get();

        return Inertia::render('Katering/Index', [
            'katerings' => $katerings,
            'filters'   => $request->only(['search', 'kota', 'jenis']),
        ]);
    }

    // Portal Customer: detail katering & daftar menunya
    public function show(Katering $katering)
    {
        $katering->load(['menus' => function ($query) {
            $query->where('status', 'tersedia');
        }]);

        return Inertia::render('Katering/Show', [
            'katering' => $katering,
        ]);
    }

    public function edit(){
        $katering = Katering::where('id_merchant', auth()->id())->first();

        return Inertia::render('Katering/Edit', [
            'katering' => $katering,
        ]);
    }

    public function update(Request $request){
        $validated = $request->validate([
            'nama' => 'required|string|max:255',
            'deskripsi' => 'nullable|string',
            'kota' => 'required|string|max:100',
            'alamat' => 'required|string',
            'telepon' => 'required|string|max:20',
        ]);

        Katering::updateOrCreate(
            ['id_merchant' => auth()->id()],
            $validated
        );

        return redirect()->back()->with('success', 'Profil katering berhasil disimpan.');
    }
}
