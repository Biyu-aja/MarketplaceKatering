<?php

namespace App\Http\Controllers;

use App\Models\Katering;
use App\Models\Menu;
use Illuminate\Database\QueryException;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MenuController extends Controller
{
    public function index()
    {
        $user = auth()->user();

        if ($user->role === 'merchant') {
            $katering = Katering::where('id_merchant', $user->id)->first();
            $menus = $katering
                ? Menu::with('katering')->where('id_katering', $katering->id)->latest()->get()
                : collect();
        } else {
            $katering = null;
            $menus = Menu::with('katering')
                ->where('status', 'tersedia')
                ->latest()
                ->get();
        }

        return Inertia::render('Menu/Index', [
            'katering' => $katering,
            'menus'    => $menus,
        ]);
    }

    public function create()
    {
        return Inertia::render('Menu/Update');
    }

    public function edit(Menu $menu)
    {
        $katering = Katering::where('id_merchant', auth()->id())->firstOrFail();

        if ($menu->id_katering !== $katering->id) {
            abort(403);
        }

        return Inertia::render('Menu/Update', [
            'menu' => $menu,
        ]);
    }

    public function show(Menu $menu)
    {
        $menu->load('katering');

        return Inertia::render('Menu/Show', [
            'menu' => $menu,
        ]);
    }

    public function store(Request $request)
    {
        $katering = Katering::where('id_merchant', auth()->id())->first();

        if (! $katering) {
            return redirect()->route('merchant.profil.edit')
                ->with('error', 'Silakan lengkapi profil katering terlebih dahulu sebelum menambah menu.');
        }

        $validated = $request->validate([
            'nama'      => 'required|string|max:255',
            'deskripsi' => 'nullable|string',
            'harga'     => 'required|integer|min:0',
            'foto'      => 'nullable|image|max:2048',
            'jenis'     => 'required|string',
            'status'    => 'required|string',
        ]);

        if ($request->hasFile('foto')) {
            $validated['foto'] = $request->file('foto')->store('menus', 'public');
        }

        $validated['id_katering'] = $katering->id;

        Menu::create($validated);

        return redirect()->route('menus.index')->with('success', 'Menu berhasil ditambahkan.');
    }

    public function update(Request $request, Menu $menu)
    {
        $katering = Katering::where('id_merchant', auth()->id())->firstOrFail();

        if ($menu->id_katering !== $katering->id) {
            abort(403);
        }

        $validated = $request->validate([
            'nama'      => 'required|string|max:255',
            'deskripsi' => 'nullable|string',
            'harga'     => 'required|integer|min:0',
            'foto'      => 'nullable|image|max:2048',
            'jenis'     => 'required|string',
            'status'    => 'required|string',
        ]);

        if ($request->hasFile('foto')) {
            $validated['foto'] = $request->file('foto')->store('menus', 'public');
        }

        $menu->update($validated);

        return redirect()->route('menus.show', $menu->id)->with('success', 'Menu berhasil diperbarui.');
    }

    public function destroy(Menu $menu)
    {
        $katering = Katering::where('id_merchant', auth()->id())->firstOrFail();

        if ($menu->id_katering !== $katering->id) {
            abort(403);
        }

        try {
            $menu->delete();
        } catch (QueryException $e) {
            return redirect()->back()->with('error', 'Menu tidak dapat dihapus karena sudah pernah dipesan.');
        }

        return redirect()->back()->with('success', 'Menu berhasil dihapus.');
    }
}
