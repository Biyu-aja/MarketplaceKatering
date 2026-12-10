import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';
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

export default function Update({ menu }: { menu?: Menu }) {
    const isEdit = Boolean(menu);
    const [preview, setPreview] = useState<string | null>(
        menu?.foto ? `/storage/${menu.foto}` : null,
    );

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Kelola Menu', href: '/merchant/menus' },
        { title: isEdit ? 'Edit Menu' : 'Tambah Menu', href: '#' },
    ];

    const { data, setData, post, processing, errors, recentlySuccessful } = useForm({
        nama: menu?.nama ?? '',
        deskripsi: menu?.deskripsi ?? '',
        harga: menu?.harga?.toString() ?? '',
        foto: null as File | null,
        jenis: menu?.jenis ?? 'Nasi Box',
        status: menu?.status ?? 'tersedia',
        ...(isEdit ? { _method: 'put' } : {}),
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        if (isEdit && menu) {
            post(`/merchant/menus/${menu.id}`);
        } else {
            post('/merchant/menus');
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={isEdit ? 'Edit Menu' : 'Tambah Menu'} />
            <div className="mx-auto w-full max-w-2xl p-6">
                <h1 className="mb-6 text-2xl font-bold">
                    {isEdit ? 'Edit Menu' : 'Tambah Menu Baru'}
                </h1>

                <form onSubmit={submit} className="space-y-4 rounded-xl border p-6">
                    <div className="grid gap-2">
                        <Label htmlFor="nama">Nama Menu</Label>
                        <Input
                            id="nama"
                            value={data.nama}
                            onChange={(e) => setData('nama', e.target.value)}
                            required
                            placeholder="Contoh: Paket Nasi Box Ayam Bakar"
                        />
                        <InputError message={errors.nama} />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="grid gap-2">
                            <Label htmlFor="harga">Harga (Rp)</Label>
                            <Input
                                id="harga"
                                type="number"
                                min={0}
                                value={data.harga}
                                onChange={(e) => setData('harga', e.target.value)}
                                required
                                placeholder="25000"
                            />
                            <InputError message={errors.harga} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="jenis">Jenis Makanan</Label>
                            <Input
                                id="jenis"
                                value={data.jenis}
                                onChange={(e) => setData('jenis', e.target.value)}
                                required
                                placeholder="Nasi Box / Prasmanan / Snack"
                            />
                            <InputError message={errors.jenis} />
                        </div>
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="status">Status</Label>
                        <select
                            id="status"
                            value={data.status}
                            onChange={(e) => setData('status', e.target.value)}
                            className="border-input bg-background h-9 w-full rounded-md border px-3 text-sm"
                        >
                            <option value="tersedia">Tersedia</option>
                            <option value="habis">Habis</option>
                        </select>
                        <InputError message={errors.status} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="foto">Foto Menu (opsional)</Label>
                        <Input
                            id="foto"
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                                const file = e.target.files?.[0] ?? null;
                                setData('foto', file);
                                if (file) {
                                    setPreview(URL.createObjectURL(file));
                                }
                            }}
                        />
                        <InputError message={errors.foto} />
                        {preview && (
                            <img
                                src={preview}
                                alt="Preview Foto Menu"
                                className="mt-2 h-44 w-full rounded-lg border object-cover"
                            />
                        )}
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="deskripsi">Deskripsi</Label>
                        <textarea
                            id="deskripsi"
                            rows={3}
                            value={data.deskripsi}
                            onChange={(e) => setData('deskripsi', e.target.value)}
                            className="border-input bg-background rounded-md border px-3 py-2 text-sm"
                            placeholder="Isi paket, lauk pauk, dll..."
                        />
                        <InputError message={errors.deskripsi} />
                    </div>

                    <div className="flex items-center gap-4 pt-2">
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Menyimpan...' : isEdit ? 'Simpan Perubahan' : 'Tambah Menu'}
                        </Button>
                        {recentlySuccessful && (
                            <span className="text-sm text-green-600">Menu berhasil disimpan.</span>
                        )}
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
