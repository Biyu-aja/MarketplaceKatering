<?php

namespace App\Http\Controllers;

use App\Models\DetailOrder;
use App\Models\Katering;
use App\Models\Menu;
use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Inertia\Inertia;

class OrderController extends Controller
{
    public function index(Request $request)
{
    $user = auth()->user();

    $orders = Order::with(['client', 'katering'])
        ->when($user->role === 'customer', function ($query) use ($user) {
            $query->where('id_client', $user->id);
        })
        ->when($user->role === 'merchant', function ($query) use ($user) {
            $katering = Katering::where('id_merchant', $user->id)->first();
            $query->where('id_katering', $katering?->id);
        })
        ->when($request->no_invoice, function ($query) use ($request) {
            $query->where('no_invoice', 'like', '%' . $request->no_invoice . '%');
        })
        // 2. Filter tambahan dari query URL (opsional, misal ?status=pending&id_client=5)
        ->when($request->status, fn ($q, $status) => $q->where('status', $status))
        ->when($request->id_client, fn ($q, $id) => $q->where('id_client', $id))
        ->latest()
        ->get();

    return Inertia::render('Orders/Index', [
        'orders' => $orders,
    ]);
}

    public function show(Order $order)
    {
        $user = auth()->user();

        // Pastikan hanya customer pemilik order atau merchant pemilik katering yang bisa mengakses invoice
        $isCustomer = $order->id_client === $user->id;
        $isMerchant = $order->katering && $order->katering->id_merchant === $user->id;

        if (! $isCustomer && ! $isMerchant) {
            abort(403);
        }

        $order->load(['client', 'katering', 'detailOrders.menu']);

        return Inertia::render('Orders/Show', [
            'order' => $order,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'id_katering'        => 'required|exists:katerings,id',
            'tanggal_pengiriman' => 'required|date|after_or_equal:today',
            'alamat_pengiriman'  => 'required|string',
            'items'              => 'required|array|min:1',
            'items.*.id_menu'    => 'required|exists:menus,id',
            'items.*.jumlah'     => 'required|integer|min:1',
            'items.*.catatan'    => 'nullable|string',
        ]);

        $order = DB::transaction(function () use ($validated) {
            $totalHarga = 0;
            $detailItems = [];

            foreach ($validated['items'] as $item) {
                $menu = Menu::where('id', $item['id_menu'])
                    ->where('id_katering', $validated['id_katering'])
                    ->firstOrFail();

                $subtotal = $menu->harga * $item['jumlah'];
                $totalHarga += $subtotal;

                $detailItems[] = [
                    'id_menu'      => $menu->id,
                    'harga_satuan' => $menu->harga,
                    'jumlah'       => $item['jumlah'],
                    'subtotal'     => $subtotal,
                    'catatan'      => $item['catatan'] ?? null,
                ];
            }

            $order = Order::create([
                'id_client'          => auth()->id(),
                'id_katering'        => $validated['id_katering'],
                'no_invoice'         => 'INV-' . now()->format('Ymd') . '-' . strtoupper(Str::random(6)),
                'total_harga'        => $totalHarga,
                'status'             => 'pending',
                'tanggal_pengiriman' => $validated['tanggal_pengiriman'],
                'alamat_pengiriman'  => $validated['alamat_pengiriman'],
            ]);

            foreach ($detailItems as $detail) {
                $detail['id_order'] = $order->id;
                DetailOrder::create($detail);
            }

            return $order;
        });

        return redirect()->route('orders.show', $order->id)
            ->with('success', 'Pesanan berhasil dibuat.');
    }

    public function update(Request $request, Order $order)
    {
        $katering = Katering::where('id_merchant', auth()->id())->firstOrFail();

        if ($order->id_katering !== $katering->id) {
            abort(403);
        }

        $validated = $request->validate([
            'status' => 'required|in:pending,diproses,selesai,batal',
        ]);

        $order->update($validated);

        return redirect()->back()->with('success', 'Status pesanan berhasil diperbarui.');
    }
}
