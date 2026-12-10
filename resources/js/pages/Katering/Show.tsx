import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import { MapPin, Phone } from 'lucide-react';
import { FormEventHandler, useState } from 'react';

interface Menu {
    id: number;
    nama: string;
    deskripsi: string | null;
    harga: number;
    foto: string | null;
    jenis: string;
    status: string;
}

interface Katering {
    id: number;
    nama: string;
    deskripsi: string | null;
    kota: string;
    alamat: string;
    telepon: string;
    menus: Menu[];
}

export default function Show({ katering }: { katering: Katering }) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Cari Katering', href: '/katering' },
        { title: katering.nama, href: `/katering/${katering.id}` },
    ];

    const [quantities, setQuantities] = useState<Record<number, number>>({});
    const [notes, setNotes] = useState<Record<number, string>>({});

    const today = new Date().toLocaleDateString('en-CA');

    const { data, setData, post, processing, errors, transform } = useForm({
        id_katering: katering.id,
        tanggal_pengiriman: today,
        alamat_pengiriman: '',
        items: [] as { id_menu: number; jumlah: number; catatan: string }[],
    });

    const selectedItems = katering.menus
        .filter((m) => (quantities[m.id] ?? 0) > 0)
        .map((m) => ({
            id_menu: m.id,
            jumlah: quantities[m.id],
            catatan: notes[m.id] ?? '',
            harga: m.harga,
            nama: m.nama,
        }));

    const totalHarga = selectedItems.reduce((sum, item) => sum + item.harga * item.jumlah, 0);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        transform((prev) => ({
            ...prev,
            items: selectedItems.map(({ id_menu, jumlah, catatan }) => ({
                id_menu,
                jumlah,
                catatan,
            })),
        }));
        post('/orders');
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={katering.nama} />
            <div className="flex flex-col gap-6 p-6">
                <div className="rounded-xl border p-6">
                    <h1 className="text-2xl font-bold">{katering.nama}</h1>
                    <p className="text-muted-foreground mt-1 text-sm">{katering.deskripsi}</p>
                    <div className="text-muted-foreground mt-3 flex flex-wrap gap-4 text-sm">
                        <span className="flex items-center gap-1.5">
                            <MapPin className="h-4 w-4" />
                            {katering.alamat}, {katering.kota}
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Phone className="h-4 w-4" />
                            {katering.telepon}
                        </span>
                    </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                    <div className="space-y-4 lg:col-span-2">
                        <h2 className="text-lg font-semibold">Daftar Menu</h2>
                        {katering.menus.length === 0 ? (
                            <div className="text-muted-foreground rounded-xl border p-6 text-center text-sm">
                                Belum ada menu yang tersedia.
                            </div>
                        ) : (
                            <div className="grid gap-4 sm:grid-cols-2">
                                {katering.menus.map((menu) => (
                                    <div key={menu.id} className="flex flex-col justify-between gap-3 rounded-xl border p-4">
                                        {menu.foto && (
                                            <img
                                                src={`/storage/${menu.foto}`}
                                                alt={menu.nama}
                                                className="h-40 w-full rounded-lg object-cover"
                                            />
                                        )}
                                        <div>
                                            <div className="flex items-start justify-between gap-2">
                                                <h3 className="font-semibold">{menu.nama}</h3>
                                                <span className="bg-muted rounded px-2 py-0.5 text-xs">
                                                    {menu.jenis}
                                                </span>
                                            </div>
                                            <p className="text-muted-foreground mt-1 text-xs">
                                                {menu.deskripsi}
                                            </p>
                                            <p className="mt-2 font-bold">
                                                Rp {menu.harga.toLocaleString('id-ID')}
                                            </p>
                                        </div>

                                        <div className="space-y-2 border-t pt-3">
                                            <div className="flex items-center gap-2">
                                                <Label htmlFor={`qty-${menu.id}`} className="text-xs">
                                                    Porsi:
                                                </Label>
                                                <Input
                                                    id={`qty-${menu.id}`}
                                                    type="number"
                                                    min={0}
                                                    value={quantities[menu.id] ?? 0}
                                                    onChange={(e) =>
                                                        setQuantities({
                                                            ...quantities,
                                                            [menu.id]: Math.max(0, Number(e.target.value)),
                                                        })
                                                    }
                                                    className="h-8 w-24"
                                                />
                                            </div>
                                            {(quantities[menu.id] ?? 0) > 0 && (
                                                <Input
                                                    placeholder="Catatan (opsional)"
                                                    value={notes[menu.id] ?? ''}
                                                    onChange={(e) =>
                                                        setNotes({ ...notes, [menu.id]: e.target.value })
                                                    }
                                                    className="h-8 text-xs"
                                                />
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <form onSubmit={submit} className="h-fit space-y-4 rounded-xl border p-5">
                        <h2 className="text-lg font-semibold">Ringkasan Pesanan</h2>

                        {selectedItems.length === 0 ? (
                            <p className="text-muted-foreground text-sm">
                                Pilih jumlah porsi menu di sebelah kiri.
                            </p>
                        ) : (
                            <ul className="space-y-2 border-b pb-3 text-sm">
                                {selectedItems.map((item) => (
                                    <li key={item.id_menu} className="flex justify-between">
                                        <span>
                                            {item.nama} x {item.jumlah}
                                        </span>
                                        <span>Rp {(item.harga * item.jumlah).toLocaleString('id-ID')}</span>
                                    </li>
                                ))}
                            </ul>
                        )}

                        <div className="flex justify-between font-bold">
                            <span>Total</span>
                            <span>Rp {totalHarga.toLocaleString('id-ID')}</span>
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="tanggal_pengiriman">Tanggal Pengiriman</Label>
                            <Input
                                id="tanggal_pengiriman"
                                type="date"
                                min={today}
                                required
                                value={data.tanggal_pengiriman}
                                onChange={(e) => setData('tanggal_pengiriman', e.target.value)}
                            />
                            <InputError message={errors.tanggal_pengiriman} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="alamat_pengiriman">Alamat Pengiriman Kantor</Label>
                            <textarea
                                id="alamat_pengiriman"
                                required
                                rows={3}
                                value={data.alamat_pengiriman}
                                onChange={(e) => setData('alamat_pengiriman', e.target.value)}
                                className="border-input bg-background rounded-md border px-3 py-2 text-sm"
                                placeholder="Alamat lengkap kantor..."
                            />
                            <InputError message={errors.alamat_pengiriman} />
                        </div>

                        <InputError message={errors.items} />

                        <Button
                            type="submit"
                            className="w-full"
                            disabled={processing || selectedItems.length === 0}
                        >
                            {processing ? 'Memproses...' : 'Pesan Sekarang'}
                        </Button>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
